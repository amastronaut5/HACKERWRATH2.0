import { useRef, useState } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import type { Mesh } from "three";
import type { PhotoData } from "@/types/memory";

interface PhotoMeshProps {
  photo: PhotoData;
  onClick: () => void;
}

export const PhotoMesh = ({ photo, onClick }: PhotoMeshProps) => {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useLoader(TextureLoader, photo.url);

  // Aspect ratio for the photo plane (default to 1:1 if dimensions not available)
  const aspect = (photo.metadata.width && photo.metadata.height) 
    ? photo.metadata.width / photo.metadata.height 
    : 1;
  const scale = 2;

  useFrame((state) => {
    if (!meshRef.current) return;

    // Gentle floating animation
    meshRef.current.position.y =
      photo.position[1] + Math.sin(state.clock.elapsedTime * 0.5 + photo.position[0]) * 0.2;

    // Hover effect
    if (hovered) {
      meshRef.current.scale.setScalar(scale * 1.2);
    } else {
      meshRef.current.scale.lerp({ x: scale * aspect, y: scale, z: 1 } as any, 0.1);
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={photo.position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
    >
      <planeGeometry args={[aspect * scale, scale]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={hovered ? 1 : 0.9}
      />
      {hovered && (
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[aspect * scale + 0.2, scale + 0.2]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
        </mesh>
      )}
    </mesh>
  );
};
