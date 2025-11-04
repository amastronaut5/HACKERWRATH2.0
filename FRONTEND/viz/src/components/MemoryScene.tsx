import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { PhotoMesh } from "./PhotoMesh";
import { ClusterSphere } from "./ClusterSphere";
import type { PhotoData, ClusterType } from "@/types/memory";

interface MemorySceneProps {
  photos: PhotoData[];
  clusterType: ClusterType;
  onPhotoSelect: (photo: PhotoData) => void;
}

export const MemoryScene = ({ photos, clusterType, onPhotoSelect }: MemorySceneProps) => {
  // Group photos by cluster
  const clusters = photos.reduce((acc, photo) => {
    if (!acc[photo.cluster]) {
      acc[photo.cluster] = [];
    }
    acc[photo.cluster].push(photo);
    return acc;
  }, {} as Record<string, PhotoData[]>);

  // Calculate cluster centers
  const clusterCenters = Object.entries(clusters).map(([clusterId, clusterPhotos]) => {
    const avgPos = clusterPhotos.reduce(
      (acc, photo) => {
        acc[0] += photo.position[0];
        acc[1] += photo.position[1];
        acc[2] += photo.position[2];
        return acc;
      },
      [0, 0, 0]
    );
    return {
      id: clusterId,
      position: [
        avgPos[0] / clusterPhotos.length,
        avgPos[1] / clusterPhotos.length,
        avgPos[2] / clusterPhotos.length,
      ] as [number, number, number],
      count: clusterPhotos.length,
    };
  });

  return (
    <Canvas
      camera={{ position: [0, 0, 40], fov: 75 }}
      gl={{ alpha: true, antialias: true }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#9d4edd" />
      <pointLight position={[0, 15, 0]} intensity={0.8} color="#00d4ff" />

      {/* Background */}
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

      {/* Cluster spheres */}
      {clusterCenters.map((cluster) => (
        <ClusterSphere
          key={cluster.id}
          position={cluster.position}
          count={cluster.count}
        />
      ))}

      {/* Photo meshes */}
      {photos.map((photo) => (
        <PhotoMesh
          key={photo.id}
          photo={photo}
          onClick={() => onPhotoSelect(photo)}
        />
      ))}

      {/* Camera controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        minDistance={20}
        maxDistance={100}
      />
    </Canvas>
  );
};
