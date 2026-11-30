import hashlib
import json
from pathlib import Path
import sys
import numpy as np
from PIL import Image
import pytest

ROOT=Path(__file__).resolve().parents[3]
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from pipeline.errors import PipelineError
from pipeline.normalize import normalize,read_portrait
from pipeline.landmarks import select_primary,detect,GROUPS
from pipeline.mesh import build_mesh
from pipeline.rig import fit_rig,PARAMETERS
from build import main

PACKAGE=ROOT/"generated"/"ArthurPendelton"
MODEL=Path(__file__).resolve().parents[1]/"models"/"face_landmarker.task"

def fake_face(width=.3,height=.4,cx=.5,cy=.5):
    angles=np.linspace(0,2*np.pi,478,endpoint=False)
    return np.column_stack((cx+width/2*np.cos(angles),cy+height/2*np.sin(angles),np.zeros(478)))

def test_no_face():
    with pytest.raises(PipelineError,match="No face"):
        select_primary([], (1000,1000))

def test_ambiguous_faces():
    with pytest.raises(PipelineError,match="Multiple faces"):
        select_primary([fake_face(),fake_face(.29,.39)],(1000,1000))

def test_selects_dominant_face():
    large,small=fake_face(),fake_face(.12,.15)
    face,quality=select_primary([small,large],(1000,1000))
    assert face is large and quality["selectedFace"]==1

@pytest.mark.parametrize("dimensions,face",[((400,400),fake_face(.2,.2)),((4000,4000),fake_face(.05,.06))])
def test_small_face(dimensions,face):
    with pytest.raises(PipelineError,match="too small"):
        select_primary([face],dimensions)

def test_square_normalization_preserves_content_and_landmark_transform():
    image=Image.new("RGB",(400,200),(120,90,70))
    points=np.array([[.25,.25,-.05],[.75,.75,.02]])
    square,normalized,metadata=normalize(image,points,400)
    assert square.size==(400,400)
    assert np.array_equal(np.asarray(square)[100:300,:,:3],np.asarray(image))
    assert np.asarray(square)[:100,:,3].max()==0
    assert normalized[0].tolist()==pytest.approx([.25,.375,-.05])
    assert metadata["contentRect"]==[0,.25,1,.5]

def test_invalid_input_and_size(tmp_path):
    with pytest.raises(PipelineError,match="Cannot read"):
        read_portrait(tmp_path/"missing.jpg")
    with pytest.raises(PipelineError,match="Working size"):
        normalize(Image.new("RGB",(400,200)),fake_face(),100)

def test_actual_detector_no_face(tmp_path):
    blank=tmp_path/"blank.png"
    Image.new("RGB",(512,512),(128,128,128)).save(blank)
    assert main(["--input",str(blank),"--output",str(tmp_path/"output"),"--model",str(MODEL)])==2
    assert not (tmp_path/"output").exists()

def test_actual_detector_mirrored_portrait():
    from PIL import ImageOps
    image=read_portrait(ROOT/"Case1"/"ArthurPendelton.jpeg")
    points,quality=detect(ImageOps.mirror(image),MODEL)
    assert len(points)==478 and quality["facesDetected"]==1
    _,p,_=normalize(image,points)
    mesh=build_mesh(p)
    rig=fit_rig(p,mesh)
    assert len(rig["deformations"]["mouthOpen"])==len(mesh["vertices"])

def test_generated_package_integrity_geometry_and_contract():
    manifest=json.loads((PACKAGE/"manifest.json").read_text())
    for path,checksum in manifest["sha256"].items():
        assert hashlib.sha256((PACKAGE/path).read_bytes()).hexdigest()==checksum
    landmarks=json.loads((PACKAGE/"landmarks.json").read_text())
    p=np.array(landmarks["points"])
    mesh=json.loads((PACKAGE/"meshes"/"face.json").read_text())
    assert build_mesh(p)==mesh
    v=np.array(mesh["vertices"])
    t=np.array(mesh["triangles"])
    a,b,c=v[t[:,0]],v[t[:,1]],v[t[:,2]]
    signed=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(b[:,1]-a[:,1])*(c[:,0]-a[:,0])
    assert signed.min()>0
    assert signed.sum()/2==pytest.approx(1)
    assert np.array_equal(v,np.array(mesh["uvs"]))
    assert all(i<len(p) for group in GROUPS.values() for i in group)
    rig=json.loads((PACKAGE/"rig.json").read_text())
    assert set(rig["parameters"])==set(PARAMETERS)
    for field in rig["deformations"].values():
        displacement=np.array(field)
        assert displacement.shape==v.shape and np.isfinite(displacement).all()
        assert np.max(abs(displacement[mesh["pinnedVertices"]]))==0
    for name in ["headX","headY"]:
        assert np.max(np.linalg.norm(rig["deformations"][name],axis=1))*2048<=8

def test_missing_model_is_actionable():
    with pytest.raises(PipelineError,match="download_model.py"):
        detect(Image.new("RGB",(512,512)),Path("nonexistent.task"))
