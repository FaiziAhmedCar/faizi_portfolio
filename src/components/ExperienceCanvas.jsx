'use client';

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import CanvasLoader from "./CanvasLoader";
import Character from "./Character";

export default function ExperienceCanvas({ animationName = "idle" }) {
  const surfaceRef = useRef();

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      gl={{ powerPreference: "high-performance", antialias: true }}
      camera={{ position: [0, 0.8, 6.8], fov: 45 }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <ambientLight intensity={0.9} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={10} />
        <directionalLight
          position={[4, 8, 5]}
          intensity={1.2}
          castShadow
          shadow-bias={-0.0005}
          shadow-mapSize={[512, 512]}
          shadow-camera-near={1}
          shadow-camera-far={20}
          shadow-camera-left={-3}
          shadow-camera-right={3}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          target={[0, -0.5, 0]}
          maxPolarAngle={Math.PI / 2 - 0.05}
        />

        <Character
          position={[0, -1.75, 0]}
          groundY={-2.01}
          surfaceRef={surfaceRef}
          scale={2.2}
          rotation={[0, 3.2, 0]}
          animationName={animationName}
        />

        {/* Solid 3D standing platform surface (raycast target) */}
        <group position={[0, -2.1, 0]}>
          <group ref={surfaceRef}>
            <mesh receiveShadow castShadow>
              <cylinderGeometry args={[2.1, 2.35, 0.18, 48]} />
              <meshStandardMaterial
                color="#3a3a4e"
                metalness={0.25}
                roughness={0.65}
              />
            </mesh>
            <mesh position={[0, -0.14, 0]} receiveShadow>
              <cylinderGeometry args={[2.35, 2.5, 0.1, 48]} />
              <meshStandardMaterial
                color="#222230"
                metalness={0.4}
                roughness={0.7}
              />
            </mesh>
          </group>
          <mesh position={[0, 0.088, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.1, 0.024, 12, 48]} />
            <meshStandardMaterial
              color="#6366f1"
              emissive="#4f46e5"
              emissiveIntensity={0.8}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.082, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.85, 0.012, 12, 48]} />
            <meshStandardMaterial
              color="#818cf8"
              emissive="#4f46e5"
              emissiveIntensity={0.5}
              roughness={0.4}
            />
          </mesh>
        </group>
        <gridHelper
          args={[2.7, 10, "#4f46e5", "#3b3b4f"]}
          position={[0, -2.0095, 0]}
        />
        <ContactShadows
          position={[0, -2.0092, 0]}
          opacity={0.95}
          scale={4.2}
          blur={1.2}
          far={3}
          resolution={256}
          color="#000000"
        />
      </Suspense>
    </Canvas>
  );
}
