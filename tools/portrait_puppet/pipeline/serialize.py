import hashlib
import json
from pathlib import Path
import cv2
import numpy as np
from .landmarks import GROUPS


def write_json(path, value):
    Path(path).write_text(json.dumps(value, indent=2, allow_nan=False)+"\n",encoding="utf-8")


def sha256(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def save_package(output, image, points, mesh, rig, transform, quality, input_path, model_path):
    for folder in ["textures","meshes","debug"]:
        (output/folder).mkdir(parents=True,exist_ok=True)
    image.save(output/"source_normalized.png")
    image.save(output/"textures"/"portrait.png")
    landmarks={"schema":"NOIR_LANDMARKS_V1", "coordinateSpace":"normalized-square-image",
               "zConvention":"MediaPipe relative depth; scaled like normalized x; not metric depth",
               "sideConvention":rig["sideConvention"], "points":points.tolist(),
               "groups":{k:[i for i in ids if i<len(points)] for k,ids in GROUPS.items()},
               "normalization":transform,"quality":quality}
    write_json(output/"landmarks.json",landmarks)
    write_json(output/"meshes"/"face.json",mesh)
    write_json(output/"rig.json",rig)
    # OpenCV overlays use RGB backing and preserve the photographic texture.
    backdrop=np.asarray(image.convert("RGB")).copy()
    xy=np.rint(points[:,:2]*image.width).astype(int)
    for x,y in xy:
        cv2.circle(backdrop,(x,y),2,(100,220,255),-1,cv2.LINE_AA)
    for key,color in [("faceContour",(240,185,80)),("eyeL",(90,240,175)),("eyeR",(90,240,175)),("mouthOuter",(255,110,130))]:
        cv2.polylines(backdrop,[xy[GROUPS[key]]],True,color,2,cv2.LINE_AA)
    from PIL import Image
    Image.fromarray(backdrop).save(output/"debug"/"debug_landmarks.png")
    backdrop=np.asarray(image.convert("RGB")).copy()
    vertices=np.rint(np.array(mesh["vertices"])*image.width).astype(int)
    cv2.polylines(backdrop,[vertices[t] for t in mesh["triangles"]],True,(100,220,200),1,cv2.LINE_AA)
    Image.fromarray(backdrop).save(output/"debug"/"debug_mesh.png")
    manifest={"schema":"NOIR_PUPPET_V1","name":input_path.stem,"rigVersion":"NOIR_RIG_V1",
              "imageSize":[image.width,image.height],"contentRect":transform["contentRect"],
              "texture":"textures/portrait.png","mesh":"meshes/face.json","rig":"rig.json",
              "landmarks":"landmarks.json","source":"source_normalized.png",
              "debug":{"landmarks":"debug/debug_landmarks.png","mesh":"debug/debug_mesh.png"},
              "provenance":{"sourceFile":input_path.name,"sourceSha256":sha256(input_path),
                            "modelSha256":sha256(model_path),"detector":"MediaPipe Face Landmarker"},
              "quality":quality,"stats":{"landmarks":len(points),"vertices":len(vertices),"triangles":len(mesh["triangles"])},
              "limitations":["Single photographic layer: mouth opening stretches existing pixels, without a cavity or teeth.",
                              "Blink compresses iris pixels; closed eyelid skin cannot be reconstructed.",
                              "Gaze, glasses, hair and background can deform together. Motion is deliberately limited."]}
    files=["source_normalized.png","textures/portrait.png","meshes/face.json","rig.json","landmarks.json","debug/debug_landmarks.png","debug/debug_mesh.png"]
    manifest["sha256"]={f:sha256(output/f) for f in files}
    write_json(output/"manifest.json",manifest)
    return manifest

