"""Fit one continuous lip/cheek surface and separate oral/dental backing.

Neutral lip arcs provide articulation targets; the AA plate supplies oral backing.
"""
import cv2
import numpy as np
from scipy.interpolate import PchipInterpolator

INNER_UP=[78,191,80,81,82,13,312,311,310,415,308]
INNER_DOWN=[78,95,88,178,87,14,317,402,318,324,308]
OUTER_UP=[61,185,40,39,37,0,267,269,270,409,291]
OUTER_DOWN=[61,146,91,181,84,17,314,405,321,375,291]


def validate_shapes(poses,triangles):
    from .errors import PipelineError
    indices=np.array(triangles)
    arrays=[np.array(points) for points in poses.values()]
    for a in arrays:
        for b in arrays:
            for amount in np.linspace(0,1,21):
                points=a+(b-a)*amount
                u,v,w=points[indices[:,0]],points[indices[:,1]],points[indices[:,2]]
                area=(v[:,0]-u[:,0])*(w[:,1]-u[:,1])-(v[:,1]-u[:,1])*(w[:,0]-u[:,0])
                if not np.isfinite(points).all() or np.min(area)<=1e-12:
                    raise PipelineError("Mouth contours fold during interpolation. Review or replace the mouth-pose plates.")


def contour(p,upper,lower,count=64):
    theta=np.linspace(0,2*np.pi,count,endpoint=False)
    left,right=p[upper[0]],p[upper[-1]]
    x=(left[0]+right[0])/2-(right[0]-left[0])/2*np.cos(theta)
    def at(ids):
        pts=p[ids];order=np.argsort(pts[:,0])
        return PchipInterpolator(pts[order,0],pts[order,1])(x)
    y=np.where(theta<=np.pi,at(upper),at(lower))
    return np.column_stack((x,y))


def radial_contour(p,upper,lower,center,count=64):
    """Sample both lip boundaries on matching rays to avoid corner foldovers."""
    from .errors import PipelineError
    boundary=p[upper+lower[-2:0:-1]]
    a=boundary-center;b=np.roll(boundary,-1,axis=0)-boundary
    result=[]
    for angle in np.linspace(0,2*np.pi,count,endpoint=False):
        direction=np.array([-np.cos(angle),-np.sin(angle)])
        denominator=direction[0]*b[:,1]-direction[1]*b[:,0]
        valid=np.abs(denominator)>1e-12
        distance=np.full(len(a),np.inf);fraction=np.full(len(a),np.inf)
        distance[valid]=(a[valid,0]*b[valid,1]-a[valid,1]*b[valid,0])/denominator[valid]
        fraction[valid]=(a[valid,0]*direction[1]-a[valid,1]*direction[0])/denominator[valid]
        hits=distance[(distance>0)&(fraction>=-1e-7)&(fraction<=1+1e-7)]
        if not len(hits):raise PipelineError("Mouth contour has no interior. Use a clear, matching mouth-pose plate.")
        result.append(center+direction*min(hits))
    return np.array(result)


def build_mouth_mesh(writer,neutral,head_mask,points,pose_points,aa_image,size):
    from .layers import polygon,blur
    p=points[:,:2];center=(p[13]+p[14])/2
    width=np.linalg.norm(p[291]-p[61]);count=64
    theta=np.linspace(0,2*np.pi,count,endpoint=False)
    ellipse=center+np.column_stack((-np.cos(theta)*width*1.2,-np.sin(theta)*width*1.05))
    # Match anatomical positions along each lip, rather than equal polar rays.
    # Rays bunch almost all rest vertices at the closed seam and stretch the
    # open-photo lip into a pointed, puckered shape when the mouth opens.
    inner_rest=contour(p,INNER_UP,INNER_DOWN,count)
    outer_rest=contour(p,OUTER_UP,OUTER_DOWN,count)
    poses={};apertures={}
    # Opening translates each lip with its original thickness and texture.
    # Corners remain anchored; most speech motion comes from the lower lip.
    articulation={"rest":(0,0,0),"aa":(.025,.20,0),"ee":(.01,.075,.01),
                  "oo":(.035,.13,-.035),"fv":(0,.025,0)}
    envelope=np.sin(theta)**2
    for name,(upper_drop,lower_drop,spread) in articulation.items():
        shift_y=width*envelope*np.where(theta<=np.pi,-upper_drop,lower_drop)
        shift_x=-width*spread*np.cos(theta)
        displacement=np.column_stack((shift_x,shift_y))
        inner=inner_rest+displacement
        outer=outer_rest+displacement
        displacement=outer-outer_rest
        rings=[inner,outer]
        for fraction in [.16,.32,.50,.68,.84,1.0]:
            rings.append(outer_rest+(ellipse-outer_rest)*fraction+displacement*(1-fraction)**1.35)
        poses[name]=np.concatenate(rings).tolist()
        apertures[name]=inner.tolist()
    vertices=np.array(poses["rest"]);triangles=[]
    targets=np.array(list(poses.values()))
    def quality(pair):
        u,v,w=(targets[:,np.array(pair)[:,i]] for i in range(3))
        return np.min((v[:,:,0]-u[:,:,0])*(w[:,:,1]-u[:,:,1])-(v[:,:,1]-u[:,:,1])*(w[:,:,0]-u[:,:,0]))
    for ring in range(7):
        for col in range(count):
            nxt=(col+1)%count;a=ring*count+col;b=ring*count+nxt;c=a+count;d=b+count
            # Pick a stable diagonal for each anatomical strip, especially
            # the nearly collinear triangles at the resting mouth corners.
            triangles.extend(max(([[a,c,b],[b,c,d]],[[a,c,d],[a,d,b]]),key=quality))
    validate_shapes(poses,triangles)
    yy,xx=np.mgrid[0:size,0:size]/size
    distance=np.sqrt(((xx-center[0])/(width*1.2))**2+((yy-center[1])/(width*1.05))**2)
    alpha=np.clip((1-distance)/.20,0,1);alpha=alpha*alpha*(3-2*alpha)*head_mask
    skin=writer.save("mouth-skin-mesh",neutral,alpha,"mouth-mesh-skin")
    x,y,w,h=skin["rect"]
    uvs=((vertices-[x,y])/[w,h]).tolist()
    lip=writer.save("mouth-lip-mesh",neutral,alpha,"mouth-mesh-lips")
    lx,ly,lw,lh=lip["rect"]
    lip_uvs=((vertices-[lx,ly])/[lw,lh]).tolist()
    # One stable oral photograph. Upper teeth follow the skull, lower teeth
    # follow the jaw. Both are occluded by the changing lip aperture.
    aa=pose_points["aa"]
    source_aperture=contour(aa,INNER_UP,INNER_DOWN,count)
    target_aperture=np.array(apertures["aa"])
    # Fit the oral backing to the modest new opening; it no longer assumes
    # the large, separately authored AA plate's jaw position and proportions.
    source_min=source_aperture.min(axis=0);target_min=target_aperture.min(axis=0)
    scale=np.ptp(target_aperture,axis=0)/np.ptp(source_aperture,axis=0)
    affine=np.array([[scale[0],0,(target_min[0]-source_min[0]*scale[0])*size],
                     [0,scale[1],(target_min[1]-source_min[1]*scale[1])*size]])
    aa_image=cv2.warpAffine(aa_image,affine,(size,size),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT_101)
    inner_aa=source_aperture*scale+target_min-source_min*scale
    cavity_mask=polygon(inner_aa,size,.55)
    gray=cv2.cvtColor(aa_image,cv2.COLOR_RGB2GRAY)
    inside=cv2.erode((cavity_mask>.9).astype(np.uint8),np.ones((3,3),np.uint8))>0
    threshold=max(55,float(np.percentile(gray[inside],68)))
    bright=((gray>threshold)&inside).astype(np.uint8)
    bright=cv2.morphologyEx(bright,cv2.MORPH_OPEN,np.ones((2,2),np.uint8))
    tooth_alpha=blur(bright, .65)*cavity_mask
    split=float((target_aperture[:,1].min()+target_aperture[:,1].max())/2)
    upper=tooth_alpha*(yy<split);lower=tooth_alpha*(yy>=split)
    # Remove bright teeth from the cavity backing to avoid doubled dentition.
    dark_pixels=aa_image[inside&(gray<threshold)]
    dark=np.median(dark_pixels,axis=0).astype(np.uint8)
    cavity=np.broadcast_to(dark,aa_image.shape).copy()
    toothless=cv2.inpaint(aa_image,cv2.dilate(bright,np.ones((5,5),np.uint8))*255,3,cv2.INPAINT_TELEA)
    cavity=(toothless*cavity_mask[:,:,None]+cavity*(1-cavity_mask[:,:,None])).astype(np.uint8)
    backing=polygon(ellipse,size,1)
    writer.save("mouth-cavity-mesh",cavity,backing,"mouth-mesh-cavity")
    writer.save("mouth-teeth-upper",aa_image,upper,"mouth-mesh-upper-teeth")
    writer.save("mouth-teeth-lower",aa_image,lower,"mouth-mesh-lower-teeth")
    return {"schema":"NOIR_MOUTH_MESH_V1","vertices":vertices.tolist(),"uvs":uvs,"triangles":triangles,
            "lipLayer":lip["id"],"lipUvs":lip_uvs,"lipTriangleCount":count*2,
            "poses":poses,"apertures":apertures,"center":center.tolist(),"width":float(width),
            "chin":p[152].tolist(),"jawDrop":{"rest":0,"aa":8/2048,"ee":1.5/2048,"oo":3/2048,"fv":.5/2048},
            "skinLayer":skin["id"],"cavityLayer":"mouth-cavity-mesh","upperTeethLayer":"mouth-teeth-upper","lowerTeethLayer":"mouth-teeth-lower",
            "texturePolicy":"Fixed neutral lip and cheek texture with anatomical arc correspondence; fitted oral backing and separate teeth. No runtime texture swaps or crossfades."}
