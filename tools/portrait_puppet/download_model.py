"""Explicit one-time online setup. build.py never accesses the network."""
import hashlib
from pathlib import Path
import urllib.request
import argparse

URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
EXPECTED_SHA256 = "64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path(__file__).parent / "models" / "face_landmarker.task")
    args = parser.parse_args()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    if not args.output.exists():
        temporary = args.output.with_suffix(".download")
        try:
            with urllib.request.urlopen(URL, timeout=90) as response:
                data = response.read()
            if len(data) < 1_000_000:
                raise RuntimeError("Downloaded model is unexpectedly small.")
            if hashlib.sha256(data).hexdigest() != EXPECTED_SHA256:
                raise RuntimeError("Model checksum mismatch; refusing the download.")
            temporary.write_bytes(data)
            temporary.replace(args.output)
        finally:
            temporary.unlink(missing_ok=True)
    digest = hashlib.sha256(args.output.read_bytes()).hexdigest()
    if digest != EXPECTED_SHA256:
        raise RuntimeError("Existing model has a different checksum. Choose another --output or provide a compatible model to build.py --model.")
    print(f"Model: {args.output}\nSHA256: {digest}")


if __name__ == "__main__":
    import sys
    try:
        main()
    except (OSError, RuntimeError) as exc:
        print(f"ERROR: Model setup failed: {exc}", file=sys.stderr)
        sys.exit(2)
