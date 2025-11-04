export type ClusterType = "location" | "people" | "date";

export interface PhotoData {
  id: string;
  url: string;
  metadata: {
    date?: Date | string;
    location?: string;
    people?: number;
    width?: number;
    height?: number;
    timestamp?: string;
    lat?: number;
    lon?: number;
    date_bucket?: string;
    location_bucket?: string;
    person_bucket?: string;
    faces?: Array<{ person_id: string; location: number[]; confidence: number }>;
    objects?: Array<{ label: string; confidence: number; bbox: number[] }>;
  };
  cluster: string;
  position: [number, number, number];
}

export interface Cluster {
  id: string;
  type: ClusterType;
  label: string;
  photos: PhotoData[];
  position: [number, number, number];
  color: string;
}
