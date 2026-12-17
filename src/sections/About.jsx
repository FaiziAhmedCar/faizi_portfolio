'use client';

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../components/Button";
import TiltCard from "../components/TiltCard";
import TechMarquee from "../components/TechMarquee";
import { cloudifyUrl } from "../lib/cloudify";

gsap.registerPlugin(ScrollTrigger);

const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

const About = () => {
    const [hasCopied, setHasCopied] = useState(false);
    const sectionRef = useRef(null);
    const isMobile = useMediaQuery({ maxWidth: 640 });
    const globeSize = isMobile ? 250 : 326;

    useGSAP(
      () => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        gsap.from(".about-card", {
          y: 38,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      },
      { scope: sectionRef }
    );

    const handleCopy = () => {
        navigator.clipboard.writeText("faiziahmedcar@gmail.com");
        setHasCopied(true);
        setTimeout(() => {
           setHasCopied(false); 
        }, 2000);   
    }
  return (
    <section ref={sectionRef} className="c-space my-20" id="about">
      <h2 className="sr-only">About Faizi Ahmed &amp; Technical Skills</h2>
      <TechMarquee />
      <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full mt-4">
        <div className="about-card col-span-1 xl:row-span-3">
          <TiltCard className="h-full rounded-lg">
            <div className="grid-container relative z-10 hover:border-white/20 transition-colors">
              <img
                src={cloudifyUrl("./assets/grid1.png")}
                alt="Faizi Ahmed 3D developer avatar"
                className="w-full sm:h-[276px] h-fit object-contain transition-transform duration-500 hover:scale-[1.03]"
              />
              <div>
                <h3 className="grid-headtext">Hi, I&apos;m Faizi Ahmed!</h3>
                <p className="grid-subtext">Full Stack Developer &amp; Software Developer with 1+ year of professional experience, currently working at Digital Vibe Solutions as a Full Stack Developer, Software Developer, and Team Lead (B.Tech CSE, GRD TMT Dehradun, 2021–2025).</p>
              </div>
            </div>
          </TiltCard>
        </div>
        <div className="about-card col-span-1 xl:row-span-3">
          <TiltCard className="h-full rounded-lg">
            <div className="grid-container relative z-10 hover:border-white/20 transition-colors">
              <img
                src="/assets/grid2.png"
                alt="Faizi Ahmed tech stack including React.js, Next.js, JavaScript, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, Three.js, Git, GitHub, and Linux VPS"
                className="w-full sm:h-[276px] h-fit object-contain transition-transform duration-500 hover:scale-[1.03]"
              />
              <div>
                <h3 className="grid-headtext">Tech Stack :</h3>
                <p className="grid-subtext">
                I specialize in the MERN Stack and Next.js (React.js, Node.js, Express.js, MongoDB, REST APIs, JavaScript, HTML5, CSS3, Tailwind CSS), authentication systems, payment gateway &amp; third-party API integrations, Git/GitHub, and Linux VPS/Server Deployment.
                </p>
              </div>
            </div>
          </TiltCard>
        </div>
        <div className="about-card col-span-1 xl:row-span-4">
          <TiltCard className="h-full rounded-lg" maxTilt={3.5}>
            <div className="grid-container relative z-10 hover:border-white/20 transition-colors">
              <div className="rounded-3xl w-full sm:h-[326px] h-[250px] flex justify-center items-center overflow-hidden">
                <Globe
                  height={globeSize}
                  width={globeSize}
                  backgroundColor="rgba(0,0,0,0)"
                  backgroundImageOpacity={0.5}
                  showAtmosphere
                  showGraticules
                  showGlobe
                  globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                  bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                  labelsData={[
                    {
                      lat: 30.377604,
                      lng: 78.067188,
                      text: "I'm here!",
                      color: "white",
                      size: 10,
                    },
                  ]}
                />
              </div>
              <div>
                <h3 className="grid-headtext">
                I work remotely and adapt to various time zones to ensure smooth project collaboration.
                </h3>
                <p className="grid-subtext">
                I work remotely from India, collaborating with clients worldwide.
                </p>
                <a href="#contact">
                  <Button
                    name="Contact Me"
                    isBeam
                    containerClass={"w-full mt-10"}
                  />
                </a>
              </div>
            </div>
          </TiltCard>
        </div>
        <div className="about-card xl:col-span-2 xl:row-span-3">
          <TiltCard className="h-full rounded-lg" maxTilt={3.5}>
            <div className="grid-container relative z-10 hover:border-white/20 transition-colors">
                <img src={cloudifyUrl("./assets/grid3.png")} alt="Software development and coding passion illustration" className="w-full sm:h-[266px] h-fit object-contain transition-transform duration-500 hover:scale-[1.02]" />
                <div>
                    <h3 className="grid-headtext">My Passion for Coding</h3>
                    <p className="grid-subtext">Coding is more than just writing lines of code—it’s about solving problems, building innovative solutions, and creating seamless digital experiences. I love transforming ideas into functional applications, exploring new technologies, and continuously learning. Every project challenges me to think creatively and push the boundaries of what's possible.</p>
                </div>
            </div>
          </TiltCard>
        </div>
        <div className="about-card xl:col-span-1 xl:row-span-2">
          <TiltCard className="h-full rounded-lg">
            <div className="grid-container relative z-10 hover:border-white/20 transition-colors">
                <img src={cloudifyUrl("./assets/grid4.png")} alt="Contact banner" className="w-full md:h-[126px] sm:h-[220px] h-36 object-cover sm:object-top rounded-lg" />
                <div className="space-y-2 flex flex-col items-center justify-center text-center">
                    <p className="grid-subtext">Contact Me</p>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="copy-container group px-3 py-1.5 rounded-lg hover:bg-black-300/70 transition-all active:scale-95"
                    >
                      {hasCopied ? (
                        <svg className="w-5 h-5 shrink-0 text-emerald-400" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M5 13l4 4L19 7"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="animate-draw-check"
                          />
                        </svg>
                      ) : (
                        <img src={cloudifyUrl("./assets/copy.svg")} alt="copy" className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform" />
                      )}
                      <p className="lg:text-xl md:text-lg sm:text-base text-sm font-medium text-gray_gradient text-white break-all">
                        {hasCopied ? "Copied Email!" : "faiziahmedcar@gmail.com"}
                      </p>
                    </button>
                </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};

export default About;
