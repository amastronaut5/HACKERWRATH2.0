import os, json
from typing import List, Dict, Any
from .config import GRAPH_JSON, DATA_DIR

os.makedirs(DATA_DIR, exist_ok=True)

def build_graph(items: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    items: [{id, filename, url, timestamp, lat, lon, objects:[{label,conf}], date_bucket, vis_cluster}]
    """
    nodes = []
    edges = []

    # photo nodes
    for it in items:
        nodes.append({
            "id": f"photo:{it['id']}",
            "type": "photo",
            "label": it["filename"],
            "attributes": {
                "timestamp": it.get("timestamp"),
                "lat": it.get("lat"),
                "lon": it.get("lon"),
                "cluster": it.get("vis_cluster"),
                "date_bucket": it.get("date_bucket"),
                "location_bucket": it.get("location_bucket"),
                "person_bucket": it.get("person_bucket"),
                "url": it.get("url"),
                "faces": it.get("faces", []),
                "objects": it.get("objects", [])
            }
        })

    # date bucket nodes + edges
    date_nodes = {}
    for it in items:
        db = it.get("date_bucket")
        if not db:
            continue
        if db not in date_nodes:
            date_nodes[db] = f"date:{db}"
            nodes.append({
                "id": date_nodes[db],
                "type": "date",
                "label": db
            })
        edges.append({
            "source": f"photo:{it['id']}",
            "target": date_nodes[db],
            "relation": "taken_on"
        })
    
    # location bucket nodes + edges
    location_nodes = {}
    for it in items:
        loc = it.get("location_bucket")
        if loc and loc != "unknown":
            if loc not in location_nodes:
                location_nodes[loc] = f"location:{loc}"
                nodes.append({
                    "id": location_nodes[loc],
                    "type": "location",
                    "label": loc
                })
            edges.append({
                "source": f"photo:{it['id']}",
                "target": location_nodes[loc],
                "relation": "taken_at"
            })
    
    # person bucket nodes + edges
    person_nodes = {}
    for it in items:
        person = it.get("person_bucket")
        if person and person != "no_person":
            if person not in person_nodes:
                person_nodes[person] = f"person:{person}"
                nodes.append({
                    "id": person_nodes[person],
                    "type": "person",
                    "label": person.replace("_", ", ")
                })
            edges.append({
                "source": f"photo:{it['id']}",
                "target": person_nodes[person],
                "relation": "contains_person"
            })

    # object label nodes + edges (top labels)
    obj_nodes = {}
    for it in items:
        for obj in it.get("objects", [])[:5]:
            lbl = obj["label"]
            if lbl not in obj_nodes:
                obj_nodes[lbl] = f"obj:{lbl}"
                nodes.append({
                    "id": obj_nodes[lbl],
                    "type": "object",
                    "label": lbl
                })
            edges.append({
                "source": f"photo:{it['id']}",
                "target": obj_nodes[lbl],
                "relation": "contains"
            })

    return {"nodes": nodes, "edges": edges, "meta": {"count": len(items)}}

def write_graph(graph: Dict[str, Any]) -> str:
    with open(GRAPH_JSON, "w", encoding="utf-8") as f:
        json.dump(graph, f, indent=2)
    return GRAPH_JSON
