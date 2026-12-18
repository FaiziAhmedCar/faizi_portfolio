'use client';

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls } from "@react-three/drei";
import CanvasLoader from "./CanvasLoader";
import DemoComputer from "./DemoComputer";

export default function ProjectsCanvas({ texture }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ powerPreference: "high-performance", antialias: true }}
    >
      <ambientLight intensity={Math.PI / 2} />
      <directionalLight position={[10, 10, 5]} />
      <Center>
        <Suspense fallback={<CanvasLoader />}>
          <group
            scale={2}
            position={[0, -3, 0]}
            rotation={[0, -0.1, 0]}
          >
            <DemoComputer texture={texture} />
          </group>
        </Suspense>
      </Center>
      <OrbitControls
        maxPolarAngle={Math.PI / 2}
        enableZoom={false}
        enablePan={false}
      />
    </Canvas>
  );
}
