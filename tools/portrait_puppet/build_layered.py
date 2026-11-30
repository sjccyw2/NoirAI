"""Build NOIR_PUPPET_V2 from a neutral portrait and offline reconstruction plates."""
import argparse
import json
from pathlib import Path
import shutil
import sys
import tempfile
import cv2
from pipeline.errors import PipelineError
from pipeline.landmarks import detect
from pipeline.normalize import read_portrait,normalize
from pipeline.mesh import build_mesh
from pipeline.rig import fit_rig
from pipeline.serialize import save_package,write_json,sha256
from pipeline.layers import build_layers


def main(argv=None):
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--recipe",type=Path,required=True)
    parser.add_argument("--output",type=Path,required=True)
    parser.add_argument("--size",type=int,default=2048)
    parser.add_argument("--corrections",type=Path)
    parser.add_argument("--model",type=Path,default=Path(__file__).parent/"models"/"face_landmarker.task")
    args=parser.parse_args(argv)
    try:
        recipe=json.loads(args.recipe.read_text(encoding="utf-8"))
        if recipe.get("schema")!="NOIR_LAYER_RECIPE_V1":raise PipelineError("Expected NOIR_LAYER_RECIPE_V1.")
        if args.corrections:
            correction=json.loads(args.corrections.read_text(encoding="utf-8"))
            if correction.get("schema")!="NOIR_LAYER_CORRECTIONS_V1":raise PipelineError("Invalid correction file.")
            recipe["corrections"]=correction["corrections"]
        source=args.recipe.parent/recipe["plates"]["neutral"]
        image=read_portrait(source);points,quality=detect(image,args.model)
        normalized,points,transform=normalize(image,points,args.size)
        mesh=build_mesh(points);rig=fit_rig(points,mesh)
        output=args.output.resolve()
        if output.exists() and any(output.iterdir()):
            if not (output/"manifest.json").is_file() or json.loads((output/"manifest.json").read_text()).get("schema")!="NOIR_PUPPET_V2":
                raise PipelineError("Choose an empty directory or an existing V2 package; V1 packages are preserved.")
        output.parent.mkdir(parents=True,exist_ok=True)
        staging_root=Path(__file__).parent/".cache"/"builds"
        staging_root.mkdir(parents=True,exist_ok=True)
        with tempfile.TemporaryDirectory(prefix=".noir-v2-",dir=staging_root) as folder:
            staging=Path(folder)
            manifest=save_package(staging,normalized,points,mesh,rig,transform,quality,source,args.model)
            layers=build_layers(staging,recipe,args.recipe.parent,args.model,points,transform)
            manifest.update(schema="NOIR_PUPPET_V2",name=recipe["name"],displayName=recipe.get("displayName",recipe["name"]),layers="layers.json",neutralGaze=recipe.get("neutralGaze","source"))
            manifest["stats"]["layers"]=len(layers["layers"])
            manifest["debug"]["layers"]="debug/debug_layers.png"
            manifest["provenance"]["reconstruction"]={k:{"file":v,"sha256":sha256(args.recipe.parent/v)} for k,v in recipe["plates"].items()}
            manifest["provenance"]["generation"]="GPT Image via built-in imagegen; offline runtime"
            if recipe.get("mouthPoses"):
                manifest["provenance"]["mouthPoses"]={k:{"file":v,"sha256":sha256(args.recipe.parent/v)} for k,v in recipe["mouthPoses"].items()}
                if (args.recipe.parent/"speech-prompts.json").is_file():shutil.copy2(args.recipe.parent/"speech-prompts.json",staging/"speech-prompts.json")
            if recipe.get("speech"):
                speech_source=args.recipe.parent/recipe["speech"]
                speech_data=json.loads(speech_source.read_text(encoding="utf-8"))
                if speech_data.get("schema")!="NOIR_SPEECH_V1":raise PipelineError("Expected NOIR_SPEECH_V1 speech cues.")
                (staging/"speech").mkdir(exist_ok=True)
                shutil.copy2(speech_source,staging/"speech"/"sample.json")
                audio=speech_source.parent/speech_data["audio"]
                shutil.copy2(audio,staging/"speech"/audio.name)
                manifest["speech"]="speech/sample.json"
            shutil.copy2(args.recipe.parent/recipe["provenance"],staging/"generation-prompts.json")
            manifest["limitations"]=["Generated reconstruction can differ subtly from the reference.","Small 2D motions only; no true head rotation.","Hair/eyewear matting and intermediate expression transitions remain reviewable."]
            manifest["sha256"]={str(p.relative_to(staging)).replace('\\','/'):sha256(p) for p in sorted(staging.rglob('*')) if p.is_file() and p.name!='manifest.json'}
            write_json(staging/"manifest.json",manifest)
            output.mkdir(exist_ok=True)
            for p in staging.rglob('*'):
                if p.is_file() and p.name!='manifest.json':
                    destination=output/p.relative_to(staging);destination.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,destination)
            shutil.copy2(staging/"manifest.json",output/"manifest.json")
        print(f"Built {output}\n{manifest['stats']}\nNeutral gaze: {manifest['neutralGaze']}")
        return 0
    except (OSError,ValueError,KeyError,cv2.error) as exc:
        print(f"ERROR: {exc}",file=sys.stderr);return 2

if __name__=='__main__':sys.exit(main())
