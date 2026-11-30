"""MediaPipe analysis. Left/right always mean the character's anatomical side."""
from pathlib import Path
import numpy as np
from .errors import PipelineError

GROUPS = {
    "faceContour": [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109],
    "eyeL": [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382],
    "eyeR": [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],
    "lidLUpper": [362,398,384,385,386,387,388,466,263],
    "lidLLower": [362,382,381,380,374,373,390,249,263],
    "lidRUpper": [33,246,161,160,159,158,157,173,133],
    "lidRLower": [33,7,163,144,145,153,154,155,133],
    "irisL": [473,474,475,476,477], "irisR": [468,469,470,471,472],
    "browL": [276,283,282,295,285,300,293,334,296,336],
    "browR": [46,53,52,65,55,70,63,105,66,107],
    "nose": [1,2,4,5,6,19,94,97,98,168,195,197,326,327],
    "mouthOuter": [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146],
    "mouthInner": [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95],
    "lipUpper": [61,185,40,39,37,0,267,269,270,409,291,78,191,80,81,82,13,312,311,310,415,308],
    "lipLower": [146,91,181,84,17,314,405,321,375,95,88,178,87,14,317,402,318,324],
    "jaw": [234,93,132,58,172,136,150,149,176,148,152,377,400,378,379,365,397,288,361,323,454],
}


def select_primary(faces, image_size, min_face_pixels=100, min_face_fraction=0.10, dominance=1.8):
    if not faces:
        raise PipelineError("No face found. Use a well-lit, unobstructed, frontal portrait.")
    areas = []
    for face in faces:
        extent = np.ptp(face[:468, :2], axis=0)
        areas.append(float(np.prod(extent)))
    ranking = sorted(range(len(faces)), key=lambda i: (-areas[i], i))
    if len(ranking) > 1 and areas[ranking[0]] < dominance * areas[ranking[1]]:
        raise PipelineError("Multiple faces found with no dominant face (largest area must be at least 1.8x the second). Crop to one person.")
    selected = faces[ranking[0]]
    if not np.isfinite(selected).all() or np.any(selected[:468, :2] < 0) or np.any(selected[:468, :2] > 1):
        raise PipelineError("Face extends outside the portrait or has invalid landmarks. Include the full face.")
    extent_px = np.ptp(selected[:468, :2], axis=0) * np.array(image_size)
    if min(extent_px) < min_face_pixels or min(extent_px) / min(image_size) < min_face_fraction:
        raise PipelineError(f"Face is too small ({extent_px[0]:.0f} x {extent_px[1]:.0f} source pixels). Use at least {min_face_pixels}px and 10% of the image's short edge.")
    return selected, {"facesDetected": len(faces), "selectedFace": ranking[0],
                      "faceSizeSourcePixels": extent_px.tolist(), "dominanceThreshold": dominance}


def detect(image, model_path: Path):
    if not model_path.is_file():
        raise PipelineError(f"Missing MediaPipe model: {model_path}. Run python tools/portrait_puppet/download_model.py once while online, or supply --model.")
    import os
    os.environ.setdefault("MPLCONFIGDIR", str(Path(__file__).resolve().parents[1]/".cache"/"matplotlib"))
    import mediapipe as mp
    from mediapipe.tasks.python import BaseOptions
    from mediapipe.tasks.python.vision import FaceLandmarker, FaceLandmarkerOptions, RunningMode
    # Detect multiple faces so ambiguity cannot silently select an arbitrary person.
    options = FaceLandmarkerOptions(base_options=BaseOptions(model_asset_buffer=model_path.read_bytes()),
        running_mode=RunningMode.IMAGE, num_faces=10,
        min_face_detection_confidence=0.5, min_face_presence_confidence=0.5)
    try:
        with FaceLandmarker.create_from_options(options) as landmarker:
            result = landmarker.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.asarray(image)))
    except (RuntimeError, ValueError) as exc:
        raise PipelineError(f"MediaPipe could not analyze the portrait. Check the model file. Detail: {exc}") from exc
    faces = [np.array([[p.x, p.y, p.z] for p in face], dtype=np.float64) for face in result.face_landmarks]
    if len(faces) >= 10:
        raise PipelineError("Detected at least ten faces; crop to a single portrait.")
    return select_primary(faces, image.size)
