import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

interface ClusterSphereProps {
  position: [number, number, number];
  count: number;
}

export const ClusterSphere = ({ position, count }: ClusterSphereProps) => {
  const meshRef = useRef<Mesh>(null);
  
  // Size based on photo count
  const radius = Math.log(count + 1) * 2;

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial
        color="#00d4ff"
        transparent
        opacity={0.1}
        wireframe
      />
    </mesh>
  );
};
