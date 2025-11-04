from typing import List, Dict, Any, Optional
import numpy as np
from sklearn.cluster import KMeans
from datetime import datetime

def cluster_by_date(items: List[Dict[str, Any]], key="timestamp") -> List[Dict[str, Any]]:
    """
    Buckets by date (YYYY-MM-DD). Returns list with 'date_bucket' for each.
    """
    for it in items:
        ts = it.get(key)
        if ts:
            try:
                date_only = ts[:10]
            except Exception:
                date_only = None
        else:
            date_only = None
        it["date_bucket"] = date_only
    return items

def cluster_by_location(items: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    Clusters items by location (lat/lon). Groups nearby locations together.
    """
    for it in items:
        lat = it.get("lat")
        lon = it.get("lon")
        if lat is not None and lon is not None:
            # Round to 2 decimal places (~1km precision)
            location_key = f"{round(lat, 2)}_{round(lon, 2)}"
            it["location_bucket"] = location_key
        else:
            it["location_bucket"] = "unknown"
    return items

def cluster_by_person(items: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    Clusters items by detected persons. Groups photos by person_id.
    """
    for it in items:
        faces = it.get("faces", [])
        if faces:
            # Get unique person IDs from faces
            person_ids = list(set([f.get("person_id") for f in faces if f.get("person_id")]))
            if person_ids:
                it["person_bucket"] = "_".join(sorted(person_ids))  # Sort for consistency
            else:
                it["person_bucket"] = "no_person"
        else:
            it["person_bucket"] = "no_person"
    return items

def cluster_vectors(vectors: List[Optional[np.ndarray]], n_clusters=4):
    valid = [(i, v) for i, v in enumerate(vectors) if v is not None]
    if not valid:
        return {}
    idxs = [i for i, _ in valid]
    X = np.stack([v for _, v in valid], axis=0)
    km = KMeans(n_clusters=n_clusters, random_state=42, n_init="auto")
    labels = km.fit_predict(X)
    return {idx: int(lbl) for idx, lbl in zip(idxs, labels)}

