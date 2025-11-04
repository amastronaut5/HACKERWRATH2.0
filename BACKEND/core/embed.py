from typing import Optional, List, Dict
from PIL import Image
import numpy as np

try:
    from sentence_transformers import SentenceTransformer
    import torch
    HAS_EMB = True
except Exception:
    HAS_EMB = False

from .config import ENABLE_EMBEDDINGS, EMBED_MODEL_NAME

_model = None
_device = "cuda" if HAS_EMB and torch.cuda.is_available() else "cpu"

def _load():
    global _model
    if ENABLE_EMBEDDINGS and HAS_EMB and _model is None:
        _model = SentenceTransformer(EMBED_MODEL_NAME).to(_device)

def embed_image(path: str) -> Optional[np.ndarray]:
    if not ENABLE_EMBEDDINGS or not HAS_EMB:
        return None
    _load()
    img = Image.open(path).convert("RGB")
    v = _model.encode(img, convert_to_numpy=True, normalize_embeddings=True)
    return v.astype(np.float32)

def embed_many(paths: List[str]) -> List[Optional[np.ndarray]]:
    return [embed_image(p) for p in paths]
