import json
from pathlib import Path
import numpy as np
from PIL import Image
from pipeline.layers import polygon,curve
from pipeline.serialize import sha256

ROOT=Path(__file__).resolve().parents[3]
PACKAGE=ROOT/"generated"/"ArthurPendelton-v2"

def test_v2_package_provenance_and_real_alpha():
    manifest=json.loads((PACKAGE/"manifest.json").read_text())
    assert manifest["schema"]=="NOIR_PUPPET_V2" and manifest["neutralGaze"]=="at-player"
    assert len(manifest["provenance"]["reconstruction"])==8
    for name,digest in manifest["sha256"].items():assert sha256(PACKAGE/name)==digest
    data=json.loads((PACKAGE/"layers.json").read_text())
    roles={layer["role"] for layer in data["layers"]}
    assert {"background","body","head","glasses","hair-front","hair-back","iris-L","iris-R","mouth-interior"}<=roles
    for layer in data["layers"]:
        image=Image.open(PACKAGE/layer["texture"])
        assert image.mode=="RGBA"
        alpha=np.asarray(image)[:,:,3]
        assert alpha.max()>0
        if layer["role"]!="background":assert alpha.min()==0
        assert all(np.isfinite(layer["rect"])) and layer["rect"][2]>0 and layer["rect"][3]>0

def test_registration_and_nonfolding_lids_lips():
    data=json.loads((PACKAGE/"layers.json").read_text())
    for name,report in data["registration"].items():
        if name!="background":assert report["medianAnchorErrorPixels"]<20
    for layer in data["layers"]:
        if "geometry" not in layer:continue
        g=layer["geometry"];v=np.array(g["vertices"]);target=np.array(g["targetVertices"]);t=np.array(g["triangles"])
        first=None
        for weight in np.linspace(0,1,21):
            p=v+(target-v)*weight
            a,b,c=p[t[:,0]],p[t[:,1]],p[t[:,2]]
            area=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(b[:,1]-a[:,1])*(c[:,0]-a[:,0])
            assert np.isfinite(p).all() and np.min(abs(area))>1e-12
            if first is None:first=np.sign(area)
            assert np.array_equal(first,np.sign(area))

def test_helper_masks_and_curve_are_resolution_independent():
    mask=polygon([[.2,.2],[.8,.2],[.8,.8],[.2,.8]],100,.5)
    assert mask[50,50]>.99 and mask[0,0]==0
    assert np.allclose(curve([[0,.2],[1,.8]],[0,.5,1]),[.2,.5,.8])


def test_authored_speech_assets_and_timing():
    import wave
    manifest=json.loads((PACKAGE/"manifest.json").read_text())
    assert len(manifest["provenance"]["mouthPoses"])==4
    clip=json.loads((PACKAGE/manifest["speech"]).read_text())
    with wave.open(str(PACKAGE/"speech"/clip["audio"])) as audio:
        duration=audio.getnframes()/audio.getframerate()
        assert 5<duration<30
    cues=clip["cues"]
    assert len(cues)>50 and all(0<=c["time"]<=duration for c in cues)
    assert all(a["time"]<=b["time"] for a,b in zip(cues,cues[1:]))
    assert {0,2,6,7,18,21}<={c["id"] for c in cues}


def test_continuous_mouth_has_one_skin_texture_and_separate_teeth():
    from pipeline.mouth_mesh import validate_shapes
    data=json.loads((PACKAGE/"layers.json").read_text());mouth=data["mouthMesh"]
    assert mouth["schema"]=="NOIR_MOUTH_MESH_V1"
    assert len(mouth["vertices"])==len(mouth["uvs"])==512
    ids={layer["id"] for layer in data["layers"]}
    assert not any(name.startswith("speech-") for name in ids)
    assert {mouth[k] for k in ["skinLayer","lipLayer","cavityLayer","upperTeethLayer","lowerTeethLayer"]}<=ids
    assert len(mouth["poses"])==5 and len(mouth["apertures"])==5
    for name,vertices in mouth["poses"].items():
        assert len(vertices)==512 and np.isfinite(vertices).all()
        assert np.allclose(np.array(vertices)[-64:],np.array(mouth["vertices"])[-64:])
    validate_shapes(mouth["poses"],mouth["triangles"])


def test_speech_keeps_neutral_lip_thickness_and_anchored_corners():
    mouth=json.loads((PACKAGE/"layers.json").read_text())["mouthMesh"]
    rest=np.array(mouth["poses"]["rest"]);count=len(mouth["apertures"]["rest"])
    # Opening must translate the lip surface, not inflate/reproject an open
    # photograph into a puckered shape. Inner and outer arcs move together.
    thickness=rest[count:2*count]-rest[:count]
    for name,points in mouth["poses"].items():
        points=np.array(points)
        assert np.allclose(points[count:2*count]-points[:count],thickness)
        assert np.max(abs(points[:2*count,0]-rest[:2*count,0]))<=mouth["width"]*.036
        assert np.allclose(points[[0,count//2],1],rest[[0,count//2],1])
    assert np.allclose(mouth["uvs"],mouth["lipUvs"])
