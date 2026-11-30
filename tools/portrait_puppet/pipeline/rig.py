"""Fit reusable displacement fields to geometry; no portrait-specific coordinates."""
import numpy as np
from .landmarks import GROUPS

PARAMETERS = {
    "headX": (-1,1,0), "headY": (-1,1,0), "headRoll": (-1,1,0),
    "eyeX": (-1,1,0), "eyeY": (-1,1,0), "eyeLOpen": (0,1,1), "eyeROpen": (0,1,1),
    "browL": (-1,1,0), "browR": (-1,1,0), "mouthOpen": (0,1,0),
    "mouthWidth": (-1,1,0), "breathe": (0,1,0), "bodySway": (-1,1,0),
}


def gaussian(v, center, radii):
    return np.exp(-np.sum(((v-center)/radii)**2, axis=1)*2)


def fit_rig(points, mesh):
    v = np.array(mesh["vertices"])
    p = points[:, :2]
    face = p[GROUPS["faceContour"]]
    lo, hi = face.min(axis=0), face.max(axis=0)
    fw, fh = hi-lo
    center = (lo+hi)/2
    head = gaussian(v, center - [0,fh*0.18], [fw*0.85,fh*0.95])
    fields = {name: np.zeros_like(v) for name in PARAMETERS}
    # Translation is <= 8 pixels on a 2048 canvas, regardless of output size.
    fields["headX"][:,0] = head * (6/2048 + (v[:,1]-center[1])*0.005)
    fields["headY"][:,1] = head * (5/2048 + (v[:,1]-center[1])*0.004)
    fields["headRoll"] = np.column_stack((-(v[:,1]-center[1]), v[:,0]-center[0])) * head[:,None] * np.deg2rad(1.2)
    mouth = p[GROUPS["mouthOuter"]]
    mc = (p[13]+p[14])/2
    mw = np.linalg.norm(p[291]-p[61])
    # Distance-weighted upper/lower lip controls, separated by the detected seam.
    upper_dist = np.min(np.linalg.norm(v[:,None,:]-p[GROUPS["lipUpper"]][None,:,:], axis=2), axis=1)
    lower_dist = np.min(np.linalg.norm(v[:,None,:]-p[GROUPS["lipLower"]][None,:,:], axis=2), axis=1)
    upper = np.exp(-(upper_dist/(mw*0.32))**2*2)
    lower = np.exp(-(lower_dist/(mw*0.60))**2*2)
    # At the seam, use nearest upper/lower surface to separate lips smoothly.
    seam = max(abs(p[14,1]-p[13,1])*0.20, mw*0.001)
    below = (np.tanh((v[:,1]-mc[1])/seam)+1)/2
    fields["mouthOpen"][:,1] = mw*(-0.026*upper*(1-below) + 0.115*lower*below)
    jaw = p[GROUPS["jaw"]]
    jaw_dist = np.min(np.linalg.norm(v[:,None,:]-jaw[None,:,:], axis=2), axis=1)
    jaw_weight = np.exp(-(jaw_dist/(fw*0.20))**2*2)*np.clip((v[:,1]-mc[1])/(fh*0.25),0,1)
    fields["mouthOpen"][:,1] += mw*0.025*jaw_weight
    fields["mouthWidth"][:,0] = (v[:,0]-mc[0])*0.10*gaussian(v,mc,[mw*0.9,mw*0.5])
    eyes = {}
    for side, corners, iris_id in [("L",(362,263),473),("R",(33,133),468)]:
        a,b = p[list(corners)]
        if a[0]>b[0]:
            a,b=b,a
        ec=(a+b)/2
        axis=(b-a)/np.linalg.norm(b-a)
        normal=np.array([-axis[1],axis[0]])
        half=np.linalg.norm(b-a)/2
        lid=p[GROUPS[f"eye{side}"]]
        local_x=(v-ec)@axis
        local_y=(v-ec)@normal
        lid_y=(lid-ec)@normal
        # Shared closure curve follows the midline of the detected eyelids.
        offset=(float(lid_y.max())+float(lid_y.min()))/2
        ec=ec+normal*offset
        local_y=(v-ec)@normal
        aperture=max(float(np.ptp(lid_y))/2,half*0.10)
        # A flat aperture zone includes every lid and iris point. Taper only
        # outside the corners, avoiding an elliptical fold across oblique lids.
        taper=np.clip((abs(local_x)/half-0.85)/0.50,0,1)
        envelope=1-taper*taper*(3-2*taper)
        inner=aperture*1.30
        # Compress aperture to 3%; outer skin follows with distance falloff.
        movement=np.minimum(abs(local_y),inner)*np.exp(-np.maximum(0,abs(local_y)-inner)/(half*0.40))*envelope
        fields[f"eye{side}Open"] = (-0.97*np.sign(local_y)*movement)[:,None]*normal
        iris=p[iris_id] if len(p)>iris_id else ec
        gaze=gaussian(v,iris,[half*0.62,aperture*0.95])
        fields["eyeX"] += gaze[:,None]*axis*half*0.075
        fields["eyeY"] += gaze[:,None]*normal*aperture*0.11
        brow_center=np.mean(p[GROUPS[f"brow{side}"]],axis=0)
        fields[f"brow{side}"][:,1]=-fh*0.012*gaussian(v,brow_center,[half*1.45,fh*0.095])
        eyes[side]={"center": ec.tolist(), "axis":axis.tolist(), "normal":normal.tolist(),
                    "halfWidth":float(half), "halfHeight":aperture, "irisCenter":iris.tolist()}
    body_center=np.array([center[0],hi[1]+fh*0.35])
    body=gaussian(v,body_center,[fw*1.6,fh*0.9])
    fields["breathe"][:,1]=-body*2.5/2048
    fields["bodySway"][:,0]=body*3/2048
    for displacement in fields.values():
        displacement[mesh["pinnedVertices"]]=0
    return {"schema":"NOIR_RIG_V1", "sideConvention":"anatomical (character left = viewer right)",
            "parameters":{name:{"min":a,"max":b,"default":c} for name,(a,b,c) in PARAMETERS.items()},
            "fit":{"faceBounds":[*lo.tolist(),*hi.tolist()],"faceCenter":center.tolist(),
                   "mouthCenter":mc.tolist(),"mouthWidth":float(mw),"eyes":eyes},
            "deformations":{name:np.round(value,10).tolist() for name,value in fields.items()},
            "limits":{"headTranslationPixelsAt2048":8,"rollDegrees":1.2,
                      "minTriangleAreaRatio":0.015,"mode":"subtle-2D-warp-no-3D-rotation"}}
