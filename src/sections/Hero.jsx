'use client';

import { Canvas } from "@react-three/fiber";
import MySetup from "./../components/MySetup";
import CanvasLoader from "./../components/CanvasLoader";
import { Suspense, useEffect, useRef, useState } from "react";
import { PerspectiveCamera } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { calculateSizes } from "../constants";
import Target from "../components/Target";
import ReactLogo from "../components/ReactLogo";
import Cube from "../components/Cube";
import Rings from "./../components/Ring";
import HeroCamera from "../components/HeroCamera";
import Button from "../components/Button";

gsap.registerPlugin(ScrollTrigger);

const HERO_ROLES = [
  "MERN & Next.js Specialist",
  "Team Lead & Cloud Deployer",
  "3D & Interactive Web Engineer",
];

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const [typedText, setTypedText] = useState(HERO_ROLES[0]);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Typewriter / kinetic role cycling effect (hold -> erase -> type next -> hold)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let roleIdx = 0;
    let charIdx = HERO_ROLES[0].length;
    let deleting = true;
    let timeoutId;

    const tick = () => {
      const target = HERO_ROLES[roleIdx];
      if (deleting) {
        if (charIdx > 0) {
          charIdx -= 1;
          setTypedText(target.slice(0, charIdx));
          timeoutId = setTimeout(tick, 28);
        } else {
          deleting = false;
          roleIdx = (roleIdx + 1) % HERO_ROLES.length;
          timeoutId = setTimeout(tick, 220);
        }
      } else {
        if (charIdx < target.length) {
          charIdx += 1;
          setTypedText(target.slice(0, charIdx));
          timeoutId = setTimeout(tick, 50);
        } else {
          deleting = true;
          timeoutId = setTimeout(tick, 2000);
        }
      }
    };

    timeoutId = setTimeout(tick, 2000);
    return () => clearTimeout(timeoutId);
  }, []);

  // Entrance & scroll-linked parallax
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".hero-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        delay: 0.35,
        ease: "power3.out",
      });

      if (headerRef.current && sectionRef.current) {
        gsap.to(headerRef.current, {
          y: -55,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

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
    <section
      ref={sectionRef}
      className="min-h-[640px] sm:min-h-screen w-full flex flex-col relative overflow-hidden"
      id="home"
    >
      <div
        ref={headerRef}
        className="w-full mx-auto flex flex-col sm:mt-36 mt-24 c-space gap-2.5 relative z-10 items-center text-center"
      >
        <p className="hero-reveal sm:text-3xl text-xl text-white font-medium font-generalsans">
          Hi, I&apos;m Faizi Ahmed! <span className="waving-hand">🤟</span>
        </p>
        <h1 className="hero-reveal hero_tag text-gray_gradient">
          Full-Stack Web Developer
        </h1>
        <p className="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black-300 bg-black-200/80 text-xs sm:text-sm text-indigo-300 font-medium min-h-[32px]">
          <span className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />
          <span>{typedText}</span>
          <span
            aria-hidden="true"
            className="inline-block w-[2px] h-4 bg-indigo-400 animate-pulse"
          />
        </p>
      </div>
      <div className="w-full h-full absolute inset-0 pointer-events-none sm:pointer-events-auto">
        {mounted && (
        <Canvas className="w-full h-full" style={{ touchAction: "pan-y" }}>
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
        )}
      </div>
      <div
        ref={ctaRef}
        className="hero-reveal absolute bottom-6 left-0 right-0 w-full z-10 c-space flex flex-col items-center gap-3"
      >
        <a href="#about" className="block w-full sm:w-fit mx-auto">
          <Button
            name="Let's work together"
            isBeam
            containerClass="sm:w-fit w-full sm:min-w-96"
          />
        </a>
        {/* Animated SVG scroll indicator */}
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="hidden sm:flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity"
        >
          <svg width="22" height="34" viewBox="0 0 22 34" fill="none">
            <rect
              x="1"
              y="1"
              width="20"
              height="32"
              rx="10"
              stroke="rgba(165, 180, 252, 0.55)"
              strokeWidth="1.5"
            />
            <circle
              cx="11"
              cy="10"
              r="2.5"
              fill="#818cf8"
              className="animate-scroll-wheel"
            />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
