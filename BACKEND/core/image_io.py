import os
from typing import List
from .config import UPLOAD_DIR

VALID_EXTS = (".jpg", ".jpeg", ".png", ".webp", ".bmp")

os.makedirs(UPLOAD_DIR, exist_ok=True)

def list_images() -> List[str]:
    if not os.path.exists(UPLOAD_DIR):
        return []
    return [f for f in os.listdir(UPLOAD_DIR) if f.lower().endswith(VALID_EXTS)]

def save_upload(filename: str, content: bytes) -> str:
    path = os.path.join(UPLOAD_DIR, filename)
    # handle overwrites simply
    with open(path, "wb") as f:
        f.write(content)
    return path

def image_path(filename: str) -> str:
    return os.path.join(UPLOAD_DIR, filename)
