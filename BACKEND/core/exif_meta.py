import exifread
from typing import Optional, Tuple
from datetime import datetime

def _gps_to_decimal(values, ref) -> Optional[float]:
    try:
        d = float(values[0].num) / float(values[0].den)
        m = float(values[1].num) / float(values[1].den)
        s = float(values[2].num) / float(values[2].den)
        deg = d + (m / 60.0) + (s / 3600.0)
        if ref in ["S", "W"]:
            deg = -deg
        return deg
    except Exception:
        return None

def read_exif(path: str) -> Tuple[Optional[str], Optional[float], Optional[float]]:
    """
    Returns (timestamp_iso, lat, lon) if available.
    """
    try:
        with open(path, 'rb') as f:
            tags = exifread.process_file(f, details=False)
        ts = None
        if "EXIF DateTimeOriginal" in tags:
            raw = str(tags["EXIF DateTimeOriginal"])
            ts = datetime.strptime(raw, "%Y:%m:%d %H:%M:%S").isoformat()

        lat = lon = None
        if all(k in tags for k in ["GPS GPSLatitude", "GPS GPSLatitudeRef", "GPS GPSLongitude", "GPS GPSLongitudeRef"]):
            lat = _gps_to_decimal(tags["GPS GPSLatitude"].values, str(tags["GPS GPSLatitudeRef"]))
            lon = _gps_to_decimal(tags["GPS GPSLongitude"].values, str(tags["GPS GPSLongitudeRef"]))
        return ts, lat, lon
    except Exception:
        return None, None, None

