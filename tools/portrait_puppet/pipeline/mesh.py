"""Deterministic Delaunay face mesh with support grid and pinned image perimeter."""
import numpy as np
from scipy.spatial import Delaunay, cKDTree
from .errors import PipelineError


def build_mesh(points):
    vertices = points[:, :2].tolist()
    # Sparse outer support, dense face landmarks. Avoid random Qhull perturbations.
    tree = cKDTree(points[:, :2])
    for y in np.linspace(0, 1, 33):
        for x in np.linspace(0, 1, 33):
            if tree.query([x, y])[0] > 0.012:
                vertices.append([float(x), float(y)])
    # Deduplicate while retaining an explicit landmark -> vertex mapping.
    unique, lookup, mapping = [], {}, []
    for index, xy in enumerate(vertices):
        key = tuple(np.round(xy, 9))
        if key not in lookup:
            lookup[key] = len(unique)
            unique.append(xy)
        if index < len(points):
            mapping.append(lookup[key])
    v = np.array(unique)
    triangulation = Delaunay(v)
    triangles = []
    for tri in triangulation.simplices:
        a, b, c = v[tri]
        area = float(np.linalg.det(np.array([b - a, c - a])))
        if abs(area) < 1e-12:
            raise PipelineError("Degenerate facial mesh. Try a sharper frontal portrait.")
        ids = tri.tolist() if area > 0 else [int(tri[0]), int(tri[2]), int(tri[1])]
        k = ids.index(min(ids))
        triangles.append(ids[k:] + ids[:k])
    triangles.sort()
    return {"schema": "NOIR_MESH_V1", "coordinateSpace": "normalized-image",
            "vertices": v.tolist(), "uvs": v.tolist(), "triangles": triangles,
            "landmarkVertexIndices": mapping,
            "pinnedVertices": np.flatnonzero(np.any((v <= 1e-9) | (v >= 1-1e-9), axis=1)).tolist()}

