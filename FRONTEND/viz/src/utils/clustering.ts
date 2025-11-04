import type { PhotoData, ClusterType } from "@/types/memory";

export const clusterPhotos = (photos: PhotoData[], clusterType: ClusterType): PhotoData[] => {
  // Group photos by cluster key
  const clusters = new Map<string, PhotoData[]>();
  
  photos.forEach(photo => {
    let clusterKey: string;
    
    switch (clusterType) {
      case "location":
        clusterKey = photo.metadata.location_bucket || photo.metadata.location || "Unknown Location";
        break;
      case "date":
        clusterKey = photo.metadata.date_bucket || "Unknown Date";
        if (clusterKey && clusterKey !== "Unknown Date") {
          // Format date bucket for display
          clusterKey = clusterKey;
        }
        break;
      case "people":
        clusterKey = photo.metadata.person_bucket || "no_person";
        if (clusterKey === "no_person") {
          clusterKey = "No People";
        } else {
          // Format person bucket for display
          clusterKey = clusterKey.replace(/_/g, ", ");
        }
        break;
      default:
        clusterKey = "default";
    }
    
    if (!clusters.has(clusterKey)) {
      clusters.set(clusterKey, []);
    }
    clusters.get(clusterKey)!.push(photo);
  });
  
  // Assign positions based on clusters
  const clusterArray = Array.from(clusters.entries());
  const updatedPhotos: PhotoData[] = [];
  
  clusterArray.forEach(([clusterKey, clusterPhotos], clusterIndex) => {
    // Calculate cluster center
    const angle = (clusterIndex * Math.PI * 2) / clusterArray.length;
    const clusterRadius = 20;
    const centerX = Math.cos(angle) * clusterRadius;
    const centerZ = Math.sin(angle) * clusterRadius;
    
    // Position photos within cluster
    clusterPhotos.forEach((photo, photoIndex) => {
      const spreadRadius = Math.min(8, Math.log(clusterPhotos.length + 1) * 2);
      const photoAngle = (photoIndex / clusterPhotos.length) * Math.PI * 2;
      const photoRadius = Math.random() * spreadRadius;
      
      const x = centerX + Math.cos(photoAngle) * photoRadius;
      const y = (Math.random() - 0.5) * 10;
      const z = centerZ + Math.sin(photoAngle) * photoRadius;
      
      updatedPhotos.push({
        ...photo,
        cluster: clusterKey,
        position: [x, y, z],
      });
    });
  });
  
  return updatedPhotos;
};
