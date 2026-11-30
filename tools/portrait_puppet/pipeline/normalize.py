"""Lossless composition: isotropic resize + transparent square padding, no crop."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps, UnidentifiedImageError
from .errors import PipelineError


def read_portrait(path: Path) -> Image.Image:
    try:
        with Image.open(path) as image:
            result = ImageOps.exif_transpose(image).convert("RGB")
    except (OSError, UnidentifiedImageError, Image.DecompressionBombError) as exc:
        raise PipelineError(f"Cannot read portrait '{path}': {exc}") from exc
    if min(result.size) < 128:
        raise PipelineError("Portrait is too small: both image dimensions must be at least 128 pixels.")
    return result


def normalize(image: Image.Image, points: np.ndarray, size: int = 2048):
    if not 256 <= size <= 4096:
        raise PipelineError("Working size must be between 256 and 4096 pixels.")
    width, height = image.size
    scale = size / max(width, height)
    nw, nh = round(width * scale), round(height * scale)
    ox, oy = (size - nw) // 2, (size - nh) // 2
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(image.resize((nw, nh), Image.Resampling.LANCZOS), (ox, oy))
    normalized = points.copy()
    normalized[:, 0] = (points[:, 0] * nw + ox) / size
    normalized[:, 1] = (points[:, 1] * nh + oy) / size
    normalized[:, 2] *= nw / size  # MediaPipe z is scaled like source x.
    transform = {"sourceSize": [width, height], "size": size,
                 "contentRect": [ox / size, oy / size, nw / size, nh / size],
                 "resizePixels": [nw, nh], "offsetPixels": [ox, oy],
                 "method": "contain-transparent-padding", "exifTransposed": True}
    return canvas, normalized, transform

