from ultralytics import YOLO

# lightweight model for speed; switches easily to yolov8s.pt / yolov8x.pt
_model = YOLO("yolov8n.pt")

def detect_objects(image_path: str):
    """
    Returns list of {label, confidence, bbox:[x1,y1,x2,y2]}
    """
    results = _model(image_path)
    out = []
    for r in results:
        names = r.names
        for b in r.boxes:
            cls = int(b.cls[0])
            conf = float(b.conf[0])
            x1, y1, x2, y2 = [float(v) for v in b.xyxy[0].tolist()]
            out.append({
                "label": names[cls],
                "confidence": conf,
                "bbox": [x1, y1, x2, y2]
            })
    return out
