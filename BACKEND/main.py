from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
import os
from typing import List, Dict, Any
from pathlib import Path

from core.config import UPLOAD_DIR, DATA_DIR, GRAPH_JSON, N_CLUSTERS, ENABLE_EMBEDDINGS
from core.image_io import list_images, save_upload, image_path
from core.exif_meta import read_exif
from core.detect import detect_objects
from core.face_recognition import extract_and_identify_faces, get_all_persons
from core.embed import embed_many
from core.cluster import cluster_by_date, cluster_by_location, cluster_by_person, cluster_vectors
from core.graph import build_graph, write_graph

app = FastAPI(title="Memory Visualizer API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Frontend build directory
FRONTEND_BUILD_DIR = Path(__file__).parent.parent / "FRONTEND" / "viz" / "dist"

# Mount static files (uploaded images)
app.mount("/upload", StaticFiles(directory=str(UPLOAD_DIR)), name="upload")

# API Routes
@app.get("/")
def root():
    return {"status": "ok", "message": "Memory Visualizer API", "version": "1.0.0"}

@app.get("/api/health")
def health():
    return {"status": "ok", "message": "MemViz backend running"}

@app.post("/api/upload")
async def upload(files: List[UploadFile] = File(...)):
    """Upload multiple image files."""
    saved = []
    errors = []
    
    for f in files:
        try:
            # Validate file type
            if not f.filename.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.bmp')):
                errors.append(f"{f.filename}: Invalid file type")
                continue
            
            content = await f.read()
            if len(content) == 0:
                errors.append(f"{f.filename}: Empty file")
                continue
            
            path = save_upload(f.filename, content)
            saved.append({
                "filename": os.path.basename(path),
                "url": f"/upload/{os.path.basename(path)}"
            })
        except Exception as e:
            errors.append(f"{f.filename}: {str(e)}")
    
    return {
        "status": "ok",
        "saved": saved,
        "errors": errors,
        "count": len(saved)
    }

@app.get("/api/scan")
def scan():
    """List all uploaded images."""
    imgs = list_images()
    return {
        "count": len(imgs),
        "images": [{"filename": img, "url": f"/upload/{img}"} for img in imgs]
    }

@app.post("/api/analyze")
async def analyze():
    """
    End-to-end analysis: exif + yolo + face recognition + embeddings + clusters + graph.json
    """
    filenames = list_images()
    if not filenames:
        raise HTTPException(status_code=400, detail="No images uploaded. Please upload images first.")
    
    items: List[Dict[str, Any]] = []
    
    # Process each image
    for idx, fn in enumerate(filenames):
        try:
            path = image_path(fn)
            
            # Extract EXIF metadata
            ts, lat, lon = read_exif(path)
            
            # Detect objects with YOLO
            objs = detect_objects(path)
            
            # Detect and identify faces
            faces = extract_and_identify_faces(path)
            
            items.append({
                "id": idx,
                "filename": fn,
                "url": f"/upload/{fn}",
                "timestamp": ts,
                "lat": lat,
                "lon": lon,
                "objects": objs,
                "faces": faces
            })
        except Exception as e:
            print(f"Error processing {fn}: {e}")
            continue
    
    # Apply clustering
    items = cluster_by_date(items)
    items = cluster_by_location(items)
    items = cluster_by_person(items)
    
    # Visual embeddings (optional)
    vis_clusters = {}
    if ENABLE_EMBEDDINGS:
        try:
            paths = [image_path(it["filename"]) for it in items]
            vecs = embed_many(paths)
            vis_clusters = cluster_vectors(vecs, n_clusters=N_CLUSTERS)
        except Exception as e:
            print(f"Error generating embeddings: {e}")
    
    # Assign visual cluster IDs
    for idx, it in enumerate(items):
        it["vis_cluster"] = vis_clusters.get(idx)
    
    # Build & write graph
    graph = build_graph(items)
    out_path = write_graph(graph)
    
    return {
        "status": "ok",
        "items": len(items),
        "graph_path": out_path,
        "clusters": {
            "date": len(set(it.get("date_bucket") for it in items)),
            "location": len(set(it.get("location_bucket") for it in items)),
            "person": len(set(it.get("person_bucket") for it in items))
        }
    }

@app.get("/api/graph")
def get_graph():
    """Get the graph data for visualization."""
    if not os.path.exists(GRAPH_JSON):
        raise HTTPException(
            status_code=404,
            detail="graph.json not found. Run /api/analyze first."
        )
    return FileResponse(GRAPH_JSON, media_type="application/json")

@app.get("/api/photos")
def get_photos():
    """Get all processed photos with metadata."""
    if not os.path.exists(GRAPH_JSON):
        return {"photos": [], "message": "No analysis performed yet. Run /api/analyze first."}
    
    import json
    with open(GRAPH_JSON, "r") as f:
        graph = json.load(f)
    
    # Extract photo nodes
    photos = []
    for node in graph.get("nodes", []):
        if node.get("type") == "photo":
            attrs = node.get("attributes", {})
            photos.append({
                "id": node.get("id"),
                "filename": node.get("label"),
                "url": attrs.get("url"),
                "timestamp": attrs.get("timestamp"),
                "lat": attrs.get("lat"),
                "lon": attrs.get("lon"),
                "date_bucket": attrs.get("date_bucket"),
                "location_bucket": attrs.get("location_bucket"),
                "person_bucket": attrs.get("person_bucket"),
                "cluster": attrs.get("cluster")
            })
    
    return {"photos": photos, "count": len(photos)}

@app.get("/api/persons")
def get_persons():
    """Get list of all detected persons."""
    persons = get_all_persons()
    return {"persons": persons, "count": len(persons)}

# Frontend static files (served after API routes)
if FRONTEND_BUILD_DIR.exists():
    # Serve static assets
    app.mount("/assets", StaticFiles(directory=str(FRONTEND_BUILD_DIR / "assets")), name="assets")
    
    # Serve frontend for all other routes
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        """Serve frontend application for all non-API routes."""
        # Don't serve API routes
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404)
        
        # Serve index.html for SPA routing
        index_path = FRONTEND_BUILD_DIR / "index.html"
        if index_path.exists():
            return FileResponse(str(index_path))
        else:
            raise HTTPException(
                status_code=404,
                detail="Frontend not built. Run 'npm run build' in FRONTEND/viz directory."
            )
else:
    @app.get("/{full_path:path}")
    async def frontend_not_built(full_path: str):
        """Inform that frontend is not built."""
        if not full_path.startswith("api/"):
            raise HTTPException(
                status_code=503,
                detail="Frontend not built. Run 'npm run build' in FRONTEND/viz directory."
            )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
