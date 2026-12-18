'use client';

import React, { Suspense, useEffect, useRef, useState } from "react";
import { myProjects } from "../constants";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import CanvasLoader from "../components/CanvasLoader";
import DemoComputer from "../components/DemoComputer";
import TiltCard from "../components/TiltCard";
import { cloudifyUrl } from "../lib/cloudify";

gsap.registerPlugin(ScrollTrigger);

const TECH_NAME_ALIASES = {
  TailwindCSS: "Tailwind CSS",
  "Tailwind css": "Tailwind CSS",
  HTML: "HTML5",
  CSS: "CSS3",
};

function formatTechName(name = "") {
  const trimmed = String(name).trim();
  return TECH_NAME_ALIASES[trimmed] || trimmed;
}

/**
 * Shared technology pill displaying icon + legible label in showcase and grid cards.
 */
function TechTagBadge({ tag, variant = "compact" }) {
  const label = formatTechName(tag?.name);
  if (!label) return null;
  const isThree = /three\.?js/i.test(label);
  const isShowcase = variant === "showcase";

  return (
    <div
      className={
        isShowcase
          ? "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-100 bg-opacity-10 border border-white/10 backdrop-filter backdrop-blur-lg transition-all duration-300 hover:bg-opacity-20 hover:border-indigo-400/50 hover:shadow-[0_0_16px_rgba(99,102,241,0.3)]"
          : "flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-100 bg-opacity-10 backdrop-filter backdrop-blur-lg"
      }
    >
      {tag?.path && (
        <img
          src={tag.path}
          alt=""
          aria-hidden="true"
          className={`${isShowcase ? "w-4 h-4" : "w-3.5 h-3.5"} object-contain shrink-0 ${
            isThree ? "brightness-0 invert" : ""
          }`}
        />
      )}
      <span className={isShowcase ? "text-xs sm:text-sm font-medium text-white-800" : "text-xs text-white-700"}>
        {label}
      </span>
    </div>
  );
}

const Projects = ({ projects = myProjects }) => {
  const projectList = projects.length > 0 ? projects : myProjects;
  const projectCount = projectList.length;
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef(null);
  const dividerLineRef = useRef(null);
  const navDirectionRef = useRef(1);

  useEffect(() => {
    setMounted(true);
  }, []);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const currentProject = projectList[selectedProjectIndex] || projectList[0];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".projects-showcase-anim", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      if (dividerLineRef.current) {
        gsap.fromTo(
          dividerLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: dividerLineRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      gsap.from(".project-grid-card", {
        y: 32,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-all-grid",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  // Directional transition when switching active project
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const dir = navDirectionRef.current;
      gsap.fromTo(
        ".animatedText",
        { x: dir * 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" }
      );
    },
    { dependencies: [selectedProjectIndex], scope: sectionRef }
  );

  const handleNavigation = (direction) => {
    navDirectionRef.current = direction === "previous" ? -1 : 1;
    setSelectedProjectIndex((prevIndex) => {
      if (direction === "previous") {
        return prevIndex === 0 ? projectCount - 1 : prevIndex - 1;
      } else {
        return prevIndex === projectCount - 1 ? 0 : prevIndex + 1;
      }
    });
  };
  const handleSelectProject = (index, scrollToShowcase = false) => {
    navDirectionRef.current = index >= selectedProjectIndex ? 1 : -1;
    setSelectedProjectIndex(index);
    if (scrollToShowcase && typeof window !== "undefined") {
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section ref={sectionRef} className="c-space my-20" id="work">
      <h2 className="head-text">My Work</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-8 sm:mt-12 w-full">
        <div className="projects-showcase-anim flex flex-col gap-5 relative sm:p-10 py-8 px-5 shadow-2xl shadow-black-200 rounded-xl overflow-hidden border border-black-300/60 bg-black-200/40">
          <div className="absolute top-0 right-0 pointer-events-none">
            <img
              src={currentProject.spotlight}
              alt=""
              aria-hidden="true"
              className="w-full h-96 object-cover rounded-xl"
            />
          </div>
          <div
            className="p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg"
            style={currentProject.logoStyle}
          >
            <img
              src={currentProject.logo}
              alt={`${currentProject.title} logo`}
              className="w-10 h-10 object-contain shadow-sm"
            />
          </div>
          <div className="flex flex-col gap-5 text-white-600 my-5">
            <h3 className="text-2xl font-semibold text-white animatedText">
              {currentProject.title}
            </h3>
            <p className="animatedText">{currentProject.desc}</p>
            <p className="animatedText">{currentProject.subdesc}</p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center flex-wrap gap-2.5">
              {(currentProject.tags || []).map((tag, index) => (
                <TechTagBadge
                  key={tag.id || `${tag.name}-${index}`}
                  tag={tag}
                  variant="showcase"
                />
              ))}
            </div>
            {currentProject.href && (
              <a
                href={currentProject.href}
                className="flex items-center gap-2 shrink-0 cursor-pointer text-white-600 hover:text-white transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                <p>Check Live Site</p>
                <img src={cloudifyUrl("/assets/arrow-up.png")} alt="arrow" className="w-3 h-3" />
              </a>
            )}
          </div>
          <div className="flex justify-between items-center mt-7">
            <button
              className="arrow-btn"
              onClick={() => handleNavigation("previous")}
              aria-label="Previous project"
            >
              <img
                src={cloudifyUrl("/assets/left-arrow.png")}
                alt="left arrow"
                className="w-4 h-4"
              />
            </button>
            <span className="text-xs font-medium text-white-500 tracking-wider">
              {selectedProjectIndex + 1} / {projectCount}
            </span>
            <button
              className="arrow-btn"
              onClick={() => handleNavigation("next")}
              aria-label="Next project"
            >
              <img
                src={cloudifyUrl("/assets/right-arrow.png")}
                alt="right arrow"
                className="w-4 h-4"
              />
            </button>
          </div>
        </div>
        <div className="projects-showcase-anim border border-black-300 bg-black-300 rounded-lg h-[300px] sm:h-[380px] lg:h-full lg:min-h-[480px]">
          {mounted && (
          <Canvas>
            <ambientLight intensity={Math.PI/2} />
            <directionalLight position={[10, 10, 5]} />
            <Center>
              <Suspense fallback={<CanvasLoader />}>
                <group
                  scale={2}
                  position={[0, -3, 0]}
                  rotation={[0, -0.1, 0]}
                >
                  <DemoComputer texture={currentProject.texture} />
                </group>
              </Suspense>
            </Center>
            <OrbitControls
            maxPolarAngle={Math.PI / 2}
            enableZoom={false}
            enablePan={false}
            />
          </Canvas>
          )}
        </div>
      </div>

      {/* All Projects Grid */}
      <div className="mt-16 pt-12 relative">
        <div
          ref={dividerLineRef}
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[1px] origin-left bg-gradient-to-r from-indigo-500/70 via-sky-400/50 to-black-300"
        />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray_gradient">
              All Projects
            </h3>
            <p className="text-white-600 text-sm sm:text-base mt-1.5">
              Click any project to preview it on the 3D display above or visit the live site directly.
            </p>
          </div>
          <span className="w-fit px-3.5 py-1.5 rounded-full text-xs font-medium bg-black-300 border border-black-500/60 text-white-700">
            {projectCount} {projectCount === 1 ? "Project" : "Projects"}
          </span>
        </div>

        <div className="projects-all-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projectList.map((project, index) => {
            const isSelected = index === selectedProjectIndex;
            const num = String(index + 1).padStart(2, "0");
            return (
              <TiltCard
                key={project._id || `${project.title}-${index}`}
                className="project-grid-card rounded-xl"
                maxTilt={5}
              >
              <div
                onClick={() => handleSelectProject(index, true)}
                className={`group relative z-10 h-full rounded-xl border p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-300 cursor-pointer overflow-hidden ${
                  isSelected
                    ? "border-indigo-500/70 bg-black-300/80 shadow-lg shadow-indigo-500/15"
                    : "border-black-300 bg-black-200/90 hover:border-white/20 hover:bg-black-300/50"
                }`}
              >
                {project.spotlight && (
                  <img
                    src={project.spotlight}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 w-full h-40 object-cover opacity-35"
                  />
                )}

                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="p-2.5 backdrop-filter backdrop-blur-3xl w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                      style={
                        project.logoStyle || {
                          backgroundColor: "#1C1C21",
                          border: "0.2px solid #2A2A35",
                        }
                      }
                    >
                      {project.logo && (
                        <img
                          src={project.logo}
                          alt={`${project.title} logo`}
                          className="w-7 h-7 object-contain"
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {isSelected && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          Viewing in 3D
                        </span>
                      )}
                      <span className="text-xs font-mono text-white-500">
                        {num}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white group-hover:text-white transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-sm text-white-600 mt-2 line-clamp-3 leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  <div className="flex items-center flex-wrap gap-2">
                    {(project.tags || []).map((tag, tagIdx) => (
                      <TechTagBadge
                        key={tag.id || `${tag.name}-${tagIdx}`}
                        tag={tag}
                        variant="compact"
                      />
                    ))}
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-black-300/80 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectProject(index, true);
                    }}
                    className="text-xs font-medium text-indigo-300 hover:text-indigo-200 transition-colors"
                  >
                    {isSelected ? "Active on 3D Screen" : "Preview in 3D"}
                  </button>

                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="group/link flex items-center gap-1.5 text-xs font-medium text-white-600 hover:text-white transition-colors"
                    >
                      <span>Live Site</span>
                      <img
                        src={cloudifyUrl("/assets/arrow-up.png")}
                        alt="arrow"
                        className="w-2.5 h-2.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  )}
                </div>
              </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
