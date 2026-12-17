'use client';

import { Canvas } from "@react-three/fiber";
import React, { Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { workExperiences } from "../constants";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import CanvasLoader from "./../components/CanvasLoader";
import Character from "./../components/Character";

gsap.registerPlugin(ScrollTrigger);

const ANIMATION_MODES = ["idle", "walk", "robot", "run"];

const Experience = ({ experiences = workExperiences }) => {
  const experienceList = experiences.length > 0 ? experiences : workExperiences;
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const [animationName, setAnimationName] = useState("idle");
  const surfaceRef = useRef();
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".work-stage-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".work-item-anim", {
        x: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".work-content",
          start: "top 84%",
          once: true,
        },
      });

      gsap.utils.toArray(".work-line-draw").forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="c-space my-20">
      <div className="w-full text-white-600">
        <h2 className="head-text">My Work Experience</h2>
        <div className="work-container">
          <div className="work-stage-reveal work-canvas h-[440px] sm:h-[520px] lg:h-[620px] lg:sticky lg:top-24 relative overflow-hidden">
            {/* Interactive animation state pill switcher */}
            <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-center gap-1.5 flex-wrap pointer-events-auto">
              {ANIMATION_MODES.map((mode) => {
                const active = animationName === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAnimationName(mode)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium capitalize transition-all duration-200 ${
                      active
                        ? "bg-indigo-500 text-white shadow-[0_0_14px_rgba(99,102,241,0.6)] scale-105"
                        : "bg-black/60 text-white-600 border border-black-300 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
            {mounted && (
            <Canvas shadows camera={{ position: [0, 0.8, 6.8], fov: 45 }}>
              <Suspense fallback={<CanvasLoader />}>
                <ambientLight intensity={0.9} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={10} />
                <directionalLight
                  position={[4, 8, 5]}
                  intensity={1.2}
                  castShadow
                  shadow-bias={-0.0005}
                  shadow-mapSize={[1024, 1024]}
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
                      <cylinderGeometry args={[2.1, 2.35, 0.18, 64]} />
                      <meshStandardMaterial
                        color="#3a3a4e"
                        metalness={0.25}
                        roughness={0.65}
                      />
                    </mesh>
                    <mesh position={[0, -0.14, 0]} receiveShadow>
                      <cylinderGeometry args={[2.35, 2.5, 0.1, 64]} />
                      <meshStandardMaterial
                        color="#222230"
                        metalness={0.4}
                        roughness={0.7}
                      />
                    </mesh>
                  </group>
                  <mesh position={[0, 0.088, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[2.1, 0.024, 16, 64]} />
                    <meshStandardMaterial
                      color="#6366f1"
                      emissive="#4f46e5"
                      emissiveIntensity={0.8}
                      roughness={0.3}
                    />
                  </mesh>
                  <mesh position={[0, 0.082, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.85, 0.012, 16, 64]} />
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
                  resolution={512}
                  color="#000000"
                />
              </Suspense>
            </Canvas>
            )}
          </div>
          <div className="work-content">
            <div className="sm:py-10 py-5 sm:px-5 px-2.5">
              {experienceList.map(
                ({ _id, id, name, pos, duration, title, icon, animation }, idx) => (
                  <div
                    key={_id || `${name}-${idx}`}
                    className="work-item-anim work-content_container group "
                    onClick={() => setAnimationName((animation ?? "idle").toLowerCase())}
                    onPointerOver={() =>
                      setAnimationName((animation ?? "idle").toLowerCase())
                    }
                    onPointerOut={() => setAnimationName("idle")}
                  >
                    <div className="flex flex-col h-full justify-start items-center py-2">
                      <div className="work-content_logo transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        <img src={icon} alt={`${name} logo`} className="w-full h-full object-contain" />
                      </div>
                      <div className="work-line-draw work-content_bar" />
                    </div>
                    <div className="sm:p-5 px-2 py-4">
                      <h3 className="font-bold text-white-800 text-base sm:text-lg">{name}</h3>
                      <p className="text-xs sm:text-sm mb-3 sm:mb-5 text-white-500">
                        {pos} --{duration}
                      </p>
                      <p className="text-sm sm:text-base group-hover:text-white transition ease-in-out duration-500">
                        {title}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
