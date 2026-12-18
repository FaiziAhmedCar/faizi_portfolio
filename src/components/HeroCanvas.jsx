'use client';

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { calculateSizes } from "../constants";
import MySetup from "./MySetup";
import CanvasLoader from "./CanvasLoader";
import Target from "./Target";
import ReactLogo from "./ReactLogo";
import Cube from "./Cube";
import Rings from "./Ring";
import HeroCamera from "./HeroCamera";

export default function HeroCanvas() {
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({
    minWidth: 441,
    maxWidth: 768,
  });
  const isTablet = useMediaQuery({
    minWidth: 769,
    maxWidth: 1024,
  });

  const size = calculateSizes(isSmall, isMobile, isTablet);

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ powerPreference: "high-performance", antialias: true }}
      className="w-full h-full"
      style={{ touchAction: "pan-y" }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <PerspectiveCamera makeDefault position={[0, 0, 30]} />

        <HeroCamera isMobile={isMobile}>
          <MySetup
            scale={size.deskScale}
            position={size.deskPosition}
            rotation={[0, 0.1, -0.01]}
          />
        </HeroCamera>

        <group>
          <Target position={size.targetPosition} scale={size.targetScale} />
          <ReactLogo
            position={size.reactLogoPosition}
            scale={size.reactLogoScale}
          />
          <Cube position={size.cubePosition} scale={size.cubeScale} />
          <Rings position={size.ringPosition} scale={size.ringScale} />
        </group>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 5, 1]} intensity={5} />
      </Suspense>
    </Canvas>
  );
}
