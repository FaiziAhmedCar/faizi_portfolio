import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, useGLTF, useTexture } from "@react-three/drei";
import { cloudifyUrl } from "../lib/cloudify";

const Cube = ({ ...props }) => {
  const { nodes } = useGLTF(cloudifyUrl("models/cube.glb"));

  const texture = useTexture(cloudifyUrl("textures/cube.png"));

  const cubeRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!cubeRef.current) return;
    const speed = hovered ? 1.8 : 0.85;
    cubeRef.current.rotation.y += delta * speed;
    cubeRef.current.rotation.x -= delta * speed;
  });

  return (
    <Float floatIntensity={2}>
      <group
        position={[9, -4, 0]}
        rotation={[2.6, 0.8, -1.8]}
        scale={0.74}
        dispose={null}
        {...props}
      >
        <mesh
          ref={cubeRef}
          castShadow
          receiveShadow
          geometry={nodes.Cube.geometry}
          material={nodes.Cube.material}
          onPointerEnter={() => setHovered(true)}
        >
          <meshMatcapMaterial matcap={texture} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
};

if (typeof window !== "undefined") {
  useGLTF.preload(cloudifyUrl("models/cube.glb"));
}

export default Cube;
