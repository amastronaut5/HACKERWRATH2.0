import { useState, useEffect } from "react";
import { Image as ImageIcon, Loader2 } from "lucide-react";
import { MemoryScene } from "@/components/MemoryScene";
import { FileUpload } from "@/components/FileUpload";
import { ClusterControls } from "@/components/ClusterControls";
import { StatsPanel } from "@/components/StatsPanel";
import { ImagePreview } from "@/components/ImagePreview";
import { Button } from "@/components/ui/button";
import { clusterPhotos } from "@/utils/clustering";
import { getGraphData, analyzePhotos } from "@/lib/api";
import { toast } from "sonner";
import type { PhotoData, ClusterType } from "@/types/memory";

const Index = () => {
  const [rawPhotos, setRawPhotos] = useState<PhotoData[]>([]);
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [clusterType, setClusterType] = useState<ClusterType>("location");
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loadPhotos = async () => {
    setIsLoading(true);
    try {
      const graphData = await getGraphData();
      
      // Convert graph nodes to PhotoData format
      const photoNodes = graphData.nodes.filter(node => node.type === "photo");
      const photoData: PhotoData[] = photoNodes.map((node) => {
        const attrs = node.attributes;
        // Ensure URL is absolute if needed
        let url = attrs.url;
        if (url && !url.startsWith("http") && !url.startsWith("/")) {
          url = `/${url}`;
        }
        
        return {
          id: node.id,
          url: url,
          metadata: {
            timestamp: attrs.timestamp,
            date: attrs.timestamp ? new Date(attrs.timestamp) : undefined,
            lat: attrs.lat,
            lon: attrs.lon,
            location: attrs.location_bucket,
            location_bucket: attrs.location_bucket,
            date_bucket: attrs.date_bucket,
            person_bucket: attrs.person_bucket,
            faces: attrs.faces,
            objects: attrs.objects,
          },
          cluster: "",
          position: [0, 0, 0],
        };
      });
      
      setRawPhotos(photoData);
    } catch (error) {
      console.error("Failed to load photos:", error);
      // If graph doesn't exist yet, that's okay
      if (error instanceof Error && !error.message.includes("404")) {
        toast.error("Failed to load photos");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const toastId = toast.loading("Analyzing photos... This may take a while.");
    
    try {
      const result = await analyzePhotos();
      toast.success(`Analysis complete! Processed ${result.items} photos`, {
        id: toastId,
      });
      
      // Reload photos after analysis
      await loadPhotos();
    } catch (error) {
      toast.error(`Analysis failed: ${error instanceof Error ? error.message : "Unknown error"}`, {
        id: toastId,
      });
      console.error("Analysis error:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleUploadComplete = () => {
    // Reload photos after upload
    loadPhotos();
  };

  // Load photos on mount
  useEffect(() => {
    loadPhotos();
  }, []);

  // Re-cluster photos when cluster type or raw photos change
  useEffect(() => {
    if (rawPhotos.length > 0) {
      const clustered = clusterPhotos(rawPhotos, clusterType);
      setPhotos(clustered);
    } else {
      setPhotos([]);
    }
  }, [rawPhotos, clusterType]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Memory Visualizer
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Explore your photos in 3D space
            </p>
          </div>
          <div className="flex gap-3">
            <FileUpload onUploadComplete={handleUploadComplete} />
            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing || isLoading}
              variant="outline"
              className="bg-secondary/50 hover:bg-secondary"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze Photos"
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* 3D Scene */}
      <div className="w-full h-full">
        <MemoryScene
          photos={photos}
          clusterType={clusterType}
          onPhotoSelect={setSelectedPhoto}
        />
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <ClusterControls
          clusterType={clusterType}
          onClusterTypeChange={setClusterType}
        />
      </div>

      {/* Stats Panel */}
      <div className="absolute top-24 right-6 z-20">
        <StatsPanel photos={photos} />
      </div>

      {/* Image Preview */}
      {selectedPhoto && (
        <ImagePreview
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}

      {/* Empty State */}
      {photos.length === 0 && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-4 max-w-md px-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <ImageIcon className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold">Upload Your Memories</h2>
            <p className="text-muted-foreground">
              Upload photos, then click "Analyze Photos" to process them with AI.
              Visualize them in an interactive 3D space clustered by location, people, or time.
            </p>
          </div>
        </div>
      )}
      
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 text-primary mx-auto animate-spin" />
            <p className="text-muted-foreground">Loading photos...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
