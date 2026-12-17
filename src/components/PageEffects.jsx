'use client';

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PageEffects() {
  const [showIntro, setShowIntro] = useState(true);
  const [introFading, setIntroFading] = useState(false);
  const progressBarRef = useRef(null);
  const orbOneRef = useRef(null);
  const orbTwoRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShowIntro(false);
      return;
    }
    const fadeTimer = setTimeout(() => setIntroFading(true), 520);
    const hideTimer = setTimeout(() => setShowIntro(false), 980);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }

      if (orbOneRef.current) {
        gsap.to(orbOneRef.current, {
          yPercent: 35,
          xPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      if (orbTwoRef.current) {
        gsap.to(orbTwoRef.current, {
          yPercent: -30,
          xPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Scroll-linked top progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-indigo-500 via-sky-400 to-purple-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]"
        />
      </div>

      {/* Ambient background floating & scroll-linked parallax orbs */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      >
        <div
          ref={orbOneRef}
          className="absolute -top-32 -left-32 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full bg-indigo-600/10 blur-[130px] animate-float-slow"
        />
        <div
          ref={orbTwoRef}
          className="absolute top-1/2 -right-36 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full bg-sky-500/10 blur-[130px] animate-float-reverse"
        />
        <div className="absolute bottom-0 left-1/3 w-[320px] h-[320px] rounded-full bg-purple-600/10 blur-[120px] animate-pulse-slow" />
      </div>

      {/* Quick intro preloader */}
      {showIntro && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[100] bg-[#010103] flex flex-col items-center justify-center gap-5 transition-all duration-500 ease-out ${
            introFading ? "opacity-0 -translate-y-4 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="relative flex items-center justify-center">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="rgba(99,102,241,0.18)"
                strokeWidth="3"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="url(#introGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="214"
                className="animate-intro-ring"
              />
              <defs>
                <linearGradient id="introGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute text-lg font-bold tracking-tight text-white">
              Faizi
            </span>
          </div>
          <div className="w-40 h-1 rounded-full bg-black-300 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 animate-intro-bar" />
          </div>
        </div>
      )}
    </>
  );
}
