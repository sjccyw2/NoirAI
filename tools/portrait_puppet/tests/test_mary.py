import json
import wave
from pathlib import Path
import numpy as np
from PIL import Image
from pipeline.serialize import sha256
from pipeline.mouth_mesh import validate_shapes

PACKAGE=Path(__file__).resolve().parents[3]/'generated'/'MaryOConnell-v2'

def test_mary_package_without_glasses_and_with_one_cavity_plate():
    manifest=json.loads((PACKAGE/'manifest.json').read_text(encoding='utf-8'))
    assert manifest['name']=='MaryOConnellV2'
    assert set(manifest['provenance']['mouthPoses'])=={'aa'}
    for name,digest in manifest['sha256'].items(): assert sha256(PACKAGE/name)==digest
    data=json.loads((PACKAGE/'layers.json').read_text())
    assert 'glasses' not in {layer['id'] for layer in data['layers']}
    for layer in data['layers']:
        image=Image.open(PACKAGE/layer['texture'])
        assert image.mode=='RGBA' and np.asarray(image)[:,:,3].max()>0
        if layer['id'] in ['lid-L-lower-closed','lid-R-lower-closed']:
            x,y,w,h=layer['rect']
            source=np.array(layer['geometry']['uvs'])*[w,h]+[x,y]
            assert np.allclose(source,layer['geometry']['vertices'])
    for name,report in data['registration'].items():
        if name!='background': assert report['medianAnchorErrorPixels']<20
    mouth=data['mouthMesh']
    validate_shapes(mouth['poses'],mouth['triangles'])
    rest=np.array(mouth['poses']['rest']);count=len(mouth['apertures']['rest'])
    for pose in mouth['poses'].values():
        points=np.array(pose)
        assert np.allclose(points[count:2*count]-points[:count],rest[count:2*count]-rest[:count])
        assert np.max(abs(points[:2*count,0]-rest[:2*count,0]))<=mouth['width']*.036

def test_mary_voice_and_cues_match_local_audio():
    speech=json.loads((PACKAGE/'speech/sample.json').read_text())
    assert speech['voice']=='Microsoft Zira Desktop'
    with wave.open(str(PACKAGE/'speech'/speech['audio'])) as audio:
        duration=audio.getnframes()/audio.getframerate()
    assert 5<duration<30 and len(speech['cues'])>50
    assert all(0<=cue['time']<=duration for cue in speech['cues'])
    assert all(a['time']<=b['time'] for a,b in zip(speech['cues'],speech['cues'][1:]))
