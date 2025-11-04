// Use relative URL in production (when served from FastAPI), absolute in development
const API_BASE_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.DEV ? "http://localhost:8000/api" : "/api");

export interface UploadResponse {
  status: string;
  saved: Array<{ filename: string; url: string }>;
  errors: string[];
  count: number;
}

export interface AnalyzeResponse {
  status: string;
  items: number;
  graph_path: string;
  clusters: {
    date: number;
    location: number;
    person: number;
  };
}

export interface PhotoNode {
  id: string;
  type: string;
  label: string;
  attributes: {
    url: string;
    timestamp?: string;
    lat?: number;
    lon?: number;
    date_bucket?: string;
    location_bucket?: string;
    person_bucket?: string;
    cluster?: number;
    faces?: Array<{ person_id: string; location: number[]; confidence: number }>;
    objects?: Array<{ label: string; confidence: number; bbox: number[] }>;
  };
}

export interface GraphData {
  nodes: PhotoNode[];
  edges: Array<{ source: string; target: string; relation: string }>;
  meta: { count: number };
}

export async function uploadPhotos(files: File[]): Promise<UploadResponse> {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("files", file);
  });

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  return response.json();
}

export async function analyzePhotos(): Promise<AnalyzeResponse> {
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error(`Analysis failed: ${response.statusText}`);
  }

  return response.json();
}

export async function getGraphData(): Promise<GraphData> {
  const response = await fetch(`${API_BASE_URL}/graph`);

  if (!response.ok) {
    throw new Error(`Failed to fetch graph: ${response.statusText}`);
  }

  return response.json();
}

export async function getPhotos(): Promise<{ photos: any[]; count: number }> {
  const response = await fetch(`${API_BASE_URL}/photos`);

  if (!response.ok) {
    throw new Error(`Failed to fetch photos: ${response.statusText}`);
  }

  return response.json();
}
