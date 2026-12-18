import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const Target = ({ position = [0, 0, 0], ...props }) => {
  const targetRef = useRef();
  const baseY = Array.isArray(position) ? position[1] : 0;

  useFrame(({ clock }) => {
    if (!targetRef.current) return;
    targetRef.current.position.y = baseY + Math.sin(clock.elapsedTime * 2) * 0.25 + 0.25;
  });

  return (
    <group {...props} position={position} ref={targetRef} rotation={[0, Math.PI / 5, 0]}>
      {/* Stand base */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.55, 0.65, 0.1, 32]} />
        <meshStandardMaterial color="#2c2c34" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Stand pole */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 1.2, 16]} />
        <meshStandardMaterial color="#4a4a55" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Target board backing */}
      <mesh position={[0, 0.5, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 0.12, 32]} />
        <meshStandardMaterial color="#d4d4d8" roughness={0.5} />
      </mesh>
      {/* Outer red ring */}
      <mesh position={[0, 0.5, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.02, 32]} />
        <meshStandardMaterial color="#dc2626" roughness={0.4} />
      </mesh>
      {/* White ring */}
      <mesh position={[0, 0.5, 0.035]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.02, 32]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.4} />
      </mesh>
      {/* Inner red ring */}
      <mesh position={[0, 0.5, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.02, 32]} />
        <meshStandardMaterial color="#dc2626" roughness={0.4} />
      </mesh>
      {/* Bullseye */}
      <mesh position={[0, 0.5, 0.065]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.02, 32]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.4} />
      </mesh>
    </group>
  );
};

export default Target;
