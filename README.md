# Memory Visualizer

A powerful 3D photo visualization system that clusters and visualizes thousands of photos by Date, Person (face recognition), and Location.

## Features

- 📸 **Bulk Upload**: Upload 1000+ images at once
- 🎯 **3D Visualization**: Interactive 3D vector space visualization using Three.js
- 🧠 **AI-Powered Analysis**: 
  - Face recognition for person clustering
  - Object detection using YOLOv8
  - Image embeddings using CLIP
- 📍 **Smart Clustering**: 
  - Date-based clustering
  - Location-based clustering (GPS)
  - Person-based clustering (face recognition)
- 🚀 **FastAPI Backend**: High-performance async API
- ⚛️ **React Frontend**: Modern UI with React Three Fiber

## Architecture

```
.
├── BACKEND/          # FastAPI backend
│   ├── main.py       # Main FastAPI application
│   ├── core/         # Core modules
│   │   ├── cluster.py       # Clustering algorithms
│   │   ├── detect.py        # YOLO object detection
│   │   ├── embed.py         # CLIP embeddings
│   │   ├── exif_meta.py     # EXIF metadata extraction
│   │   ├── face_recognition.py  # Face detection & recognition
│   │   ├── graph.py         # Graph construction
│   │   └── image_io.py      # Image I/O utilities
│   └── requirements.txt
│
└── FRONTEND/
    └── viz/          # React + Vite frontend
        ├── src/
        │   ├── components/   # React components
        │   ├── lib/         # API client
        │   └── pages/       # Page components
        └── package.json
```

## Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd BACKEND
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

**Note**: `face-recognition` requires `dlib`, which may need system dependencies:
- **Ubuntu/Debian**: `sudo apt-get install cmake libopenblas-dev liblapack-dev`
- **macOS**: `brew install cmake`
- **Windows**: Pre-built wheels are available, but you may need Visual C++ Build Tools

4. Run the backend:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd FRONTEND/viz
```

2. Install dependencies:
```bash
npm install
```

3. Build for production:
```bash
npm run build
```

The built files will be in `FRONTEND/viz/dist/` and will be served by FastAPI.

## Usage

1. **Start the backend**:
```bash
cd BACKEND
python main.py
```

2. **Upload photos**: Use the "Upload Photos" button in the frontend

3. **Analyze photos**: Click "Analyze Photos" to process all uploaded images
   - This extracts EXIF data (date, location)
   - Detects objects using YOLO
   - Recognizes faces
   - Generates embeddings
   - Creates clusters

4. **Visualize**: Select a clustering type (Date, Location, or People) to see photos grouped in 3D space

## API Endpoints

- `POST /api/upload` - Upload multiple image files
- `POST /api/analyze` - Analyze all uploaded photos
- `GET /api/graph` - Get graph data for visualization
- `GET /api/photos` - Get all processed photos
- `GET /api/persons` - Get list of detected persons

## Development

### Frontend Development

For frontend development with hot reload:
```bash
cd FRONTEND/viz
npm run dev
```

Set `VITE_API_URL=http://localhost:8000/api` in `.env` if needed.

### Backend Development

The backend uses FastAPI's automatic documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Configuration

Edit `BACKEND/core/config.py` to adjust:
- `ENABLE_EMBEDDINGS`: Enable/disable CLIP embeddings
- `EMBED_MODEL_NAME`: CLIP model name
- `N_CLUSTERS`: Number of visual clusters

## Performance

- Face recognition: ~0.5-1s per image
- Object detection: ~0.3-0.5s per image
- Embeddings: ~0.2-0.4s per image
- For 1000 images, analysis takes approximately 10-20 minutes

## License

MIT
