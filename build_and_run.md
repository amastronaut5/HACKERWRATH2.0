# Build and Run Instructions

## Quick Start

### 1. Backend Setup

```bash
# Navigate to backend
cd BACKEND

# Create virtual environment (recommended)
python -m venv venv
# Activate it:
# Windows: venv\Scripts\activate
# Linux/Mac: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
```

The backend will start on `http://localhost:8000`

### 2. Frontend Build

```bash
# Navigate to frontend
cd FRONTEND/viz

# Install dependencies
npm install

# Build for production
npm run build
```

The built files will be in `FRONTEND/viz/dist/`

### 3. Access the Application

Once both are set up:
- Backend serves the frontend automatically at `http://localhost:8000`
- API documentation at `http://localhost:8000/docs`
- Frontend (if built) will be served from FastAPI

## Development Mode

For frontend development with hot reload:

```bash
cd FRONTEND/viz
npm run dev
```

This starts Vite dev server on `http://localhost:8080` (or configured port).

Make sure to set `VITE_API_URL=http://localhost:8000/api` in your `.env` file if needed.

## Troubleshooting

### Face Recognition Issues

If `face-recognition` fails to install:
- **Windows**: Install Visual C++ Build Tools
- **Linux**: Install `cmake` and `dlib` dependencies
- **macOS**: Install `cmake` via Homebrew

### Port Conflicts

If port 8000 is in use:
- Edit `BACKEND/main.py` and change the port in `uvicorn.run()`

### Missing Models

Models will be downloaded automatically on first use:
- YOLOv8 model (~6MB)
- CLIP model (~150MB)
- Face recognition models

## Production Deployment

1. Build the frontend: `cd FRONTEND/viz && npm run build`
2. Run the backend: `cd BACKEND && python main.py`
3. FastAPI will serve both the API and frontend static files
4. Configure reverse proxy (nginx) if needed
5. Set environment variables for production settings
