"""Build a self-contained NOIR_PUPPET_V1 package without network access."""
import argparse
from pathlib import Path
import shutil
import sys
import tempfile


def main(argv=None):
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input",required=True,type=Path)
    parser.add_argument("--output",required=True,type=Path)
    parser.add_argument("--size",type=int,default=2048)
    parser.add_argument("--model",type=Path,default=Path(__file__).parent/"models"/"face_landmarker.task")
    args=parser.parse_args(argv)
    try:
        from pipeline.errors import PipelineError
        from pipeline.normalize import read_portrait,normalize
        from pipeline.landmarks import detect
        from pipeline.mesh import build_mesh
        from pipeline.rig import fit_rig
        from pipeline.serialize import save_package
    except ImportError as exc:
        print(f"ERROR: Missing dependency ({exc}). Run python -m pip install -r tools/portrait_puppet/requirements.txt",file=sys.stderr)
        return 2
    try:
        image=read_portrait(args.input)
        points,quality=detect(image,args.model)
        normalized,points,transform=normalize(image,points,args.size)
        mesh=build_mesh(points)
        rig=fit_rig(points,mesh)
        output=args.output.resolve()
        if output.exists() and (not output.is_dir() or any(output.iterdir())):
            # Only overwrite known generated files in our own package directory.
            import json
            try:
                existing=json.loads((output/"manifest.json").read_text(encoding="utf-8"))
            except (OSError,ValueError) as exc:
                raise PipelineError("Output is nonempty and is not a NOIR_PUPPET_V1 package. Choose a fresh directory.") from exc
            if existing.get("schema")!="NOIR_PUPPET_V1":
                raise PipelineError("Output has an incompatible manifest. Choose a fresh directory.")
        output.parent.mkdir(parents=True,exist_ok=True)
        with tempfile.TemporaryDirectory(prefix=".noir-build-",dir=output.parent) as staging:
            stage=Path(staging)
            manifest=save_package(stage,normalized,points,mesh,rig,transform,quality,args.input,args.model)
            output.mkdir(exist_ok=True)
            for file in sorted(stage.rglob("*")):
                if file.is_file() and file.name!="manifest.json":
                    target=output/file.relative_to(stage)
                    target.parent.mkdir(parents=True,exist_ok=True)
                    shutil.copy2(file,target)
            # Publish manifest last so a failed analysis never leaves a valid-looking package.
            shutil.copy2(stage/"manifest.json",output/"manifest.json")
        print(f"Built {output}\n{manifest['stats']}\nPreview: npm run puppet-viewer")
        return 0
    except (PipelineError,OSError) as exc:
        print(f"ERROR: {exc}",file=sys.stderr)
        return 2


if __name__=="__main__":
    sys.exit(main())
