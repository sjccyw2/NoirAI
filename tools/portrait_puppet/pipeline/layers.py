"""Register reconstruction plates, extract alpha layers, and fit feature strips.

All photo edits are supplied plates. OpenCV does registration, matting and
deterministic asset extraction; no network or image model runs in this module.
"""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
from .landmarks import detect, GROUPS
from .normalize import read_portrait, normalize
from .serialize import write_json, sha256
from .errors import PipelineError


def blur(mask, sigma):
    return cv2.GaussianBlur(mask.astype(np.float32), (0,0), max(sigma,.1))


def polygon(points, size, feather=1):
    mask=np.zeros((size,size),np.float32)
    cv2.fillPoly(mask,[np.rint(np.array(points)*size).astype(np.int32)],1)
    return np.clip(blur(mask,feather),0,1)


def curve(points, xs):
    points=np.array(points); order=np.argsort(points[:,0]); points=points[order]
    return np.interp(xs,points[:,0],points[:,1])


def register_plate(path, target, target_points, model, size, facial=True):
    image=read_portrait(path)
    canvas,_,_=normalize(image,np.zeros((1,3)),size)
    rgb=np.asarray(canvas)[:,:,:3].copy()
    report={"sha256":sha256(path),"sourceSize":list(image.size),"method":"resize"}
    if facial:
        points,_=detect(image,model)
        _,points,_=normalize(image,points,size)
        anchors=[1,4,5,6,168,197,195,93,323,234,454,98,327]
        affine,_=cv2.estimateAffinePartial2D(points[anchors,:2]*size,target_points[anchors,:2]*size,method=cv2.LMEDS)
        if affine is None: raise PipelineError(f"Cannot align reconstruction plate: {path.name}")
        rgb=cv2.warpAffine(rgb,affine,(size,size),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT)
        xy=cv2.transform(points[:,:2][None].astype(np.float64)*size,affine)[0]/size
        points[:,:2]=xy
        error=float(np.median(np.linalg.norm(xy[anchors]-target_points[anchors,:2],axis=1))*size)
        if error>size*.015: raise PipelineError(f"Plate {path.name} does not match the neutral pose ({error:.1f}px alignment error).")
        report.update(method="landmark-similarity",matrix=affine.tolist(),medianAnchorErrorPixels=error)
        return rgb,points,report
    return rgb,None,report


def subject_mask(neutral,helper,points,size,content_rect):
    # GPT can return a checkerboard RGB image instead of genuine alpha. Treat
    # that as a segmentation hint only, never as a transparent texture.
    raw=Image.open(helper)
    if raw.mode=="RGBA" and np.asarray(raw)[:,:,3].min()<10:
        canvas=Image.new("RGBA",(size,size))
        x,y,w,h=content_rect
        canvas.paste(raw.resize((round(w*size),round(h*size))),(round(x*size),round(y*size)))
        hint=np.asarray(canvas)[:,:,3]/255
        method="generated-alpha-refined"
    else:
        image=read_portrait(helper); normal,_,_=normalize(image,np.zeros((1,3)),size)
        rgb=np.asarray(normal)[:,:,:3].astype(float)
        hint=np.clip((rgb[:,:,0]-rgb[:,:,2]-6)/22,0,1)
        method="RGB-cutout-hint-refined-with-GrabCut"
    small=768; rgb=cv2.resize(neutral,(small,small)); hint=cv2.resize(hint,(small,small))
    mask=np.full((small,small),cv2.GC_PR_BGD,np.uint8)
    mask[hint>.35]=cv2.GC_PR_FGD
    mask[cv2.erode((hint>.8).astype(np.uint8),np.ones((9,9),np.uint8))>0]=cv2.GC_FGD
    mask[cv2.dilate((hint>.10).astype(np.uint8),np.ones((21,21),np.uint8))==0]=cv2.GC_BGD
    x,y,w,h=content_rect
    mask[:round(y*small)]=cv2.GC_BGD;mask[round((y+h)*small):]=cv2.GC_BGD
    cv2.setRNGSeed(0)
    cv2.grabCut(rgb,mask,None,np.zeros((1,65),np.float64),np.zeros((1,65),np.float64),4,cv2.GC_INIT_WITH_MASK)
    matte=np.isin(mask,[cv2.GC_FGD,cv2.GC_PR_FGD]).astype(np.float32)
    matte=cv2.resize(matte,(size,size),interpolation=cv2.INTER_LINEAR)
    return np.clip(blur(matte,.65),0,1),method


class LayerWriter:
    def __init__(self,output,size):
        self.output=output;self.size=size;self.layers=[];self.masks={}
        (output/"layers").mkdir(exist_ok=True);(output/"masks").mkdir(exist_ok=True)

    def save(self,name,rgb,alpha,role="head",**properties):
        alpha=np.clip(alpha,0,1)
        ys,xs=np.where(alpha>1/255)
        if len(xs)==0: raise PipelineError(f"Empty layer mask: {name}")
        x0,y0=max(0,int(xs.min())-2),max(0,int(ys.min())-2)
        x1,y1=min(self.size,int(xs.max())+3),min(self.size,int(ys.max())+3)
        rgba=np.dstack((rgb,np.rint(alpha*255).astype(np.uint8)))
        Image.fromarray(rgba[y0:y1,x0:x1]).save(self.output/"layers"/f"{name}.png")
        Image.fromarray(np.rint(alpha*255).astype(np.uint8)).save(self.output/"masks"/f"{name}.png")
        layer={"id":name,"texture":f"layers/{name}.png","mask":f"masks/{name}.png","rect":[x0/self.size,y0/self.size,(x1-x0)/self.size,(y1-y0)/self.size],"role":role,**properties}
        self.layers.append(layer);self.masks[name]=alpha
        return layer

    def strip(self,name,rgb,xs,outer,source_edge,rest_edge,closed_edge,region,role):
        # Four depth rows, many columns: each lid/lip has its own nonfolding
        # mesh, with texture seam and moving edge represented explicitly.
        vertices=[];uvs=[];targets=[]
        for fraction in np.linspace(0,1,5):
            for x,outer_y,source_y,rest_y,closed_y in zip(xs,outer,source_edge,rest_edge,closed_edge):
                vertices.append([float(x),float(outer_y+(rest_y-outer_y)*fraction)])
                uvs.append([float(x),float(outer_y+(source_y-outer_y)*fraction)])
                targets.append([float(x),float(outer_y+(closed_y-outer_y)*fraction)])
        triangles=[];cols=len(xs)
        for row in range(4):
            for col in range(cols-1):
                a=row*cols+col;b=a+1;c=a+cols;d=c+1
                triangles.extend([[a,b,c],[b,d,c]])
        layer=self.save(name,rgb,region,role)
        x,y,w,h=layer["rect"]
        local_uv=[[(u-x)/w,(v-y)/h] for u,v in uvs]
        layer["geometry"]={"vertices":vertices,"targetVertices":targets,"uvs":local_uv,"triangles":triangles}
        return layer


def build_layers(output,recipe,recipe_dir,model,points,transform):
    size=transform["size"];paths={name:recipe_dir/file for name,file in recipe["plates"].items()}
    needed={"neutral","clean","closed","mouth","background","subject","sclera","skin"}
    if needed-set(paths):raise PipelineError(f"Missing reconstruction plates: {sorted(needed-set(paths))}")
    neutral=np.asarray(Image.open(output/"textures"/"portrait.png"))[:,:,:3].copy()
    p=points[:,:2];plate={};pp={};registration={}
    for name in ["clean","closed","mouth","background","sclera","skin"]:
        plate[name],pp[name],registration[name]=register_plate(paths[name],neutral,points,model,size,name!="background")
    # Source texture and neutral facial geometry remain the same coordinate system.
    face=p[GROUPS["faceContour"]];lo=face.min(axis=0);hi=face.max(axis=0);fw,fh=hi-lo
    matte,matte_method=subject_mask(neutral,paths["subject"],points,size,transform["contentRect"])
    yy,xx=np.mgrid[0:size,0:size]/size
    # Follow the jaw rather than cutting a rectangular piece out of the jacket.
    # The upper enclosure includes hair and ears; the subject matte supplies
    # their actual silhouette. A short neck overlap hides small head motion.
    jaw=p[GROUPS["jaw"]].copy()
    jaw[:,1]+=fh*.025
    enclosure=[[lo[0]-fw*.28,0],[hi[0]+fw*.28,0],
               [hi[0]+fw*.28,p[454,1]+fh*.10],
               [hi[0]+fw*.08,p[454,1]+fh*.17],
               *jaw[::-1].tolist(),
               [lo[0]-fw*.08,p[234,1]+fh*.17],
               [lo[0]-fw*.28,p[234,1]+fh*.10]]
    head_region=polygon(enclosure,size,1.2)
    head_mask=matte*head_region
    body_region=1-head_region
    overlap=cv2.dilate((body_region>.5).astype(np.uint8),np.ones((25,25),np.uint8)).astype(np.float32)
    body_mask=matte*blur(overlap,1)
    hidden_neck=((overlap>.5)&(head_region>.01)&(matte>.01)).astype(np.uint8)*255
    torso=cv2.inpaint(neutral,hidden_neck,7,cv2.INPAINT_TELEA)
    # Remove the complete old silhouette, including antialiasing and flyaways.
    # An eroded replacement leaves a second outline when the head moves.
    interior=blur(cv2.dilate((matte>.005).astype(np.uint8),np.ones((49,49),np.uint8)),7)
    background=(neutral*(1-interior[:,:,None])+plate["background"]*interior[:,:,None]).astype(np.uint8)
    writer=LayerWriter(output,size)
    content=np.zeros((size,size),np.float32);cx,cy,cw,ch=transform["contentRect"]
    content[round(cy*size):round((cy+ch)*size),round(cx*size):round((cx+cw)*size)]=1
    writer.save("background",background,content,"background")
    writer.save("torso",torso,body_mask,"body")
    # Hair and brows are extracted from the master. Their backing uses the
    # generated scalp plate, with a generous hidden overlap to avoid gaps.
    hair_zone=(yy<(np.mean(p[[70,300],1])-fh*.07)).astype(np.float32)*head_mask
    difference=np.max(np.abs(neutral.astype(float)-plate["skin"].astype(float)),axis=2)
    hair=blur(((difference>30)&(hair_zone>.5)).astype(np.float32),1)*hair_zone
    hair=cv2.morphologyEx(hair,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
    brows={}
    for side in ["L","R"]:
        pts=p[GROUPS[f"brow{side}"]];center=pts.mean(axis=0)
        brows[side]=polygon((pts-center)*[1.18,1.5]+center,size,1.5)
    # Preserve the master away from reconstructed regions. The cleaned face is
    # only needed around the spectacles, not over the entire face or silhouette.
    eye_band=polygon([[lo[0]-fw*.2,lo[1]+fh*.22],[hi[0]+fw*.2,lo[1]+fh*.22],[hi[0]+fw*.2,lo[1]+fh*.53],[lo[0]-fw*.2,lo[1]+fh*.53]],size,8)
    base=(neutral*(1-eye_band[:,:,None])+plate["clean"]*eye_band[:,:,None]).astype(np.uint8)
    # Keep reconstructed scalp strictly under opaque hair, avoiding a light
    # outline where the generator's scalp silhouette differs from the master.
    skin_mask=np.maximum(cv2.erode((hair>.98).astype(np.uint8),np.ones((7,7),np.uint8)),np.maximum(brows["L"],brows["R"]))
    base=(base*(1-skin_mask[:,:,None])+plate["skin"]*skin_mask[:,:,None]).astype(np.uint8)
    writer.save("face",base,head_mask,"head")
    writer.save("hair-back",neutral,hair,"hair-back")
    # Separate small flyaway fringe zone to permit modest independent parallax.
    fringe=hair*polygon([[lo[0],lo[1]-fh*.6],[hi[0],lo[1]-fh*.6],[hi[0],lo[1]],[lo[0],lo[1]+fh*.1]],size,2)
    writer.save("hair-front",neutral,fringe,"hair-front")
    for side in ["L","R"]:writer.save(f"brow-{side}",neutral,brows[side],f"brow-{side}")
    features={};corrections=recipe.get("corrections",{})
    for name,correction in corrections.items():
        offset=correction.get("offset",[0,0])
        if name not in ["eye-L","eye-R","mouth"] or len(offset)!=2 or not np.isfinite(offset).all() or max(abs(np.array(offset)))>.025:
            raise PipelineError(f"Invalid alignment correction: {name}. Offsets must be two finite values within +/-0.025.")
    for side in ["L","R"]:
        ids=GROUPS[f"eye{side}"];eye=p[ids];bounds=[eye.min(axis=0),eye.max(axis=0)]
        ew=bounds[1][0]-bounds[0][0];eh=bounds[1][1]-bounds[0][1]
        correction=corrections.get(f"eye-{side}",{})
        offset=np.array(correction.get("offset",[0,0]),float)
        # Feature guides use normalized square coordinates and are reviewable.
        xs=np.linspace(bounds[0][0]-ew*.20,bounds[1][0]+ew*.20,25)
        upper=curve(p[GROUPS[f"lid{side}Upper"]],xs)
        lower=curve(p[GROUPS[f"lid{side}Lower"]],xs)
        closed=(upper*.35+lower*.65)
        closed_points=pp["closed"][:,:2]
        source_seam=(curve(closed_points[GROUPS[f"lid{side}Upper"]],xs)+curve(closed_points[GROUPS[f"lid{side}Lower"]],xs))/2
        top=np.full_like(xs,bounds[0][1]-eh*.85);bottom=np.full_like(xs,bounds[1][1]+eh*.70)
        region=polygon([[xs[0],top[0]],[xs[-1],top[-1]],[xs[-1],bottom[-1]],[xs[0],bottom[0]]],size,1.5)
        writer.save(f"sclera-{side}",plate["sclera"],region,f"sclera-{side}")
        iris_id=473 if side=="L" else 468;ic=p[iris_id]
        radius=float(np.mean(np.linalg.norm(p[GROUPS[f"iris{side}"]][1:]-ic,axis=1)))
        radius=max(radius,ew*.15)
        iris_alpha=np.clip((radius-np.hypot(xx-ic[0],yy-ic[1]))*size+0.7,0,1)
        writer.save(f"iris-{side}",plate["clean"],iris_alpha,f"iris-{side}")
        # Open lids use the master; closing uses actual generated skin, not iris
        # compression. Both texture sets share the same animated strip geometry.
        writer.strip(f"lid-{side}-upper-open",plate["clean"],xs,top,upper,upper,closed,region,f"lid-{side}-open")
        writer.strip(f"lid-{side}-lower-open",plate["clean"],xs,bottom,lower,lower,closed,region,f"lid-{side}-open")
        writer.strip(f"lid-{side}-upper-closed",plate["closed"],xs,top,source_seam,upper,closed,region,f"lid-{side}-closed")
        # Some closed-eye plates place the lash seam far below the neutral
        # aperture. Stretching that tiny lower strip makes lashes hang down.
        # The neutral lower lid already contains skin, so it can travel upward
        # with the closing lid while the generated upper lid covers the eye.
        preserve_lower=recipe.get("closedLowerLid")=="neutral"
        writer.strip(f"lid-{side}-lower-closed",plate["clean"] if preserve_lower else plate["closed"],xs,bottom,lower if preserve_lower else source_seam,lower,closed,region,f"lid-{side}-closed")
        features[f"eye-{side}"]={"xs":xs.tolist(),"upper":upper.tolist(),"lower":lower.tolist(),"closed":closed.tolist(),"center":ic.tolist(),"radius":radius,"offset":offset.tolist(),"gazeRange":[ew*.12,eh*.16]}
    # Mouth strips surround an independently masked photographic cavity.
    mp=pp["mouth"][:,:2];mouth=p[GROUPS["mouthOuter"]];mw=np.ptp(mouth[:,0]);mc=(p[13]+p[14])/2
    xs=np.linspace(mouth[:,0].min()-mw*.20,mouth[:,0].max()+mw*.20,33)
    ui=[78,191,80,81,82,13,312,311,310,415,308];li=[78,95,88,178,87,14,317,402,318,324,308]
    rest_upper=curve(p[ui],xs);rest_lower=curve(p[li],xs)
    open_upper=curve(mp[ui],xs);open_lower=curve(mp[li],xs)
    # Opening the source pose must not reverse a lip edge.
    envelope=np.maximum(0,1-((xs-mc[0])/(mw*.50))**2)
    open_upper=np.minimum(open_upper,rest_upper-mw*.018*envelope)
    open_lower=np.maximum(open_lower,rest_lower+mw*.12*envelope)
    top=np.full_like(xs,mouth[:,1].min()-mw*.20);bottom=np.full_like(xs,mouth[:,1].max()+mw*.36)
    region=polygon([[xs[0],top[0]],[xs[-1],top[-1]],[xs[-1],bottom[-1]],[xs[0],bottom[0]]],size,2)
    writer.save("mouth-interior",plate["mouth"],region,"mouth-interior")
    for part,outer,source_edge,rest_edge,opened in [("upper",top,open_upper,rest_upper,open_upper),("lower",bottom,open_lower,rest_lower,open_lower)]:
        writer.strip(f"lip-{part}-neutral",neutral,xs,outer,rest_edge,rest_edge,opened,region,"lip-neutral")
        writer.strip(f"lip-{part}-open",plate["mouth"],xs,outer,source_edge,rest_edge,opened,region,"lip-open")
    features["mouth"]={"xs":xs.tolist(),"upper":rest_upper.tolist(),"lower":rest_lower.tolist(),"openUpper":open_upper.tolist(),"openLower":open_lower.tolist(),"center":mc.tolist(),"offset":corrections.get("mouth",{}).get("offset",[0,0])}
    # Optional authored speech poses include lips, cavity and surrounding jaw
    # skin. One shared soft mask prevents a moving rectangular patch boundary.
    mouth_mesh=None
    if recipe.get("mouthPoses"):
        # Lip poses are derived continuously from the neutral contours. Only
        # the AA photograph is needed for the hidden cavity and teeth.
        if "aa" not in recipe["mouthPoses"]:raise PipelineError("Mouth mesh requires an aa cavity plate.")
        distance=np.sqrt(((xx-mc[0])/(mw*.98))**2+((yy-mc[1]-mw*.12)/(mw*.72))**2)
        soft=np.clip((1-distance)/.30,0,1)
        soft=soft*soft*(3-2*soft)
        pose_points={};aa_image=None
        for pose,file in recipe["mouthPoses"].items():
            if pose not in ["aa","ee","oo","fv"]:raise PipelineError(f"Unknown mouth pose: {pose}")
            rgb,pose_landmarks,report=register_plate(recipe_dir/file,neutral,points,model,size)
            ring=(distance>.78)&(distance<1)
            correction=np.clip(np.median(neutral[ring].astype(float)-rgb[ring].astype(float),axis=0),-12,12)
            rgb=np.clip(rgb.astype(float)+correction,0,255).astype(np.uint8)
            registration[f"speech-{pose}"]=report
            pose_points[pose]=pose_landmarks[:,:2]
            if pose=="aa":aa_image=rgb
        from .mouth_mesh import build_mouth_mesh
        mouth_mesh=build_mouth_mesh(writer,neutral,head_mask,points,pose_points,aa_image,size)
    # Isolate original wire rims by difference against a glasses-free plate,
    # while excluding eyelids/irises to keep expressions independent.
    glasses_zone=np.zeros_like(matte)
    for side in ["L","R"]:
        e=p[GROUPS[f"eye{side}"]];ec=e.mean(axis=0);ew=np.ptp(e[:,0]);eh=np.ptp(e[:,1])
        glasses_zone=np.maximum(glasses_zone,polygon([[ec[0]-ew*.88,ec[1]-eh*1.6],[ec[0]+ew*.88,ec[1]-eh*1.6],[ec[0]+ew*.88,ec[1]+eh*2.7],[ec[0]-ew*.88,ec[1]+eh*2.7]],size,1))
    glasses_zone=np.maximum(glasses_zone,polygon([p[33]+[-fw*.15,0],p[263]+[fw*.15,0],p[263]+[fw*.15,fh*.04],p[33]+[-fw*.15,fh*.04]],size,1))
    diff=np.max(abs(neutral.astype(float)-plate["clean"].astype(float)),axis=2)
    gm=np.clip((diff-18)/25,0,1)*glasses_zone
    for side in ["L","R"]:
        e=p[GROUPS[f"eye{side}"]];ec=e.mean(axis=0)
        gm*=1-polygon((e-ec)*1.02+ec,size,.8)
    gm=blur(gm,.5)
    if recipe.get("hasGlasses",True):
        writer.save("glasses",neutral,gm,"glasses")
    mask_preview=(neutral*.55).astype(np.uint8)
    for mask,color in [(head_mask,(80,210,160)),(hair,(180,140,250)),(gm,(255,195,80))]:
        contours,_=cv2.findContours((mask>.4).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
        cv2.drawContours(mask_preview,contours,-1,color,2)
    Image.fromarray(mask_preview).save(output/"debug"/"debug_layers.png")
    data={"schema":"NOIR_LAYERS_V2","coordinateSpace":"normalized-square-image","layers":writer.layers,"features":features,
          "headPivot":[float((lo[0]+hi[0])/2),float(hi[1])],"faceBounds":[*lo.tolist(),*hi.tolist()],"mouthMesh":mouth_mesh,
          "registration":registration,"matteMethod":matte_method,"neutralGaze":recipe.get("neutralGaze","source"),
          "recipe":{"schema":"NOIR_LAYER_CORRECTIONS_V1","corrections":corrections},
          "generatedPixelPolicy":"GPT Image plates; every generated source retained with hashes and prompts. Neutral is a new player-facing preset, not the original JPEG."}
    write_json(output/"layers.json",data)
    return data
