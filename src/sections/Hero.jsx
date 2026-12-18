'use client';

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Button from "../components/Button";

const HeroCanvas = dynamic(() => import("../components/HeroCanvas"), {
  ssr: false,
});

const HERO_ROLES = [
  "MERN & Next.js Specialist",
  "Team Lead & Cloud Deployer",
  "3D & Interactive Web Engineer",
];

const Hero = () => {
  const [canvasReady, setCanvasReady] = useState(false);
  const [typedText, setTypedText] = useState(HERO_ROLES[0]);

  // Defer heavy WebGL setup until after initial text paint / LCP
  useEffect(() => {
    let cancelId;
    if (typeof window.requestIdleCallback === "function") {
      cancelId = window.requestIdleCallback(() => setCanvasReady(true), {
        timeout: 450,
      });
      return () => window.cancelIdleCallback?.(cancelId);
    }
    cancelId = window.setTimeout(() => setCanvasReady(true), 150);
    return () => window.clearTimeout(cancelId);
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

  return (
    <section
      className="min-h-[640px] sm:min-h-screen w-full flex flex-col relative overflow-hidden"
      id="home"
    >
      <div className="w-full mx-auto flex flex-col sm:mt-36 mt-24 c-space gap-2.5 relative z-10 items-center text-center">
        <p className="sm:text-3xl text-xl text-white font-medium font-generalsans">
          Hi, I&apos;m Faizi Ahmed! <span className="waving-hand">🤟</span>
        </p>
        <h1 className="hero_tag text-gray_gradient">
          Full-Stack Web Developer
        </h1>
        <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black-300 bg-black-200/80 text-xs sm:text-sm text-indigo-300 font-medium min-h-[32px]">
          <span className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />
          <span>{typedText}</span>
          <span
            aria-hidden="true"
            className="inline-block w-[2px] h-4 bg-indigo-400 animate-pulse"
          />
        </p>
      </div>
      <div className="w-full h-full absolute inset-0 pointer-events-none sm:pointer-events-auto">
        {canvasReady && <HeroCanvas />}
      </div>
      <div className="absolute bottom-6 left-0 right-0 w-full z-10 c-space flex flex-col items-center gap-3">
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
