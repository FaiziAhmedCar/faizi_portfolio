'use client';

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { workExperiences } from "../constants";
import { useInViewOnce } from "../lib/useInViewOnce";

const ExperienceCanvas = dynamic(() => import("../components/ExperienceCanvas"), {
  ssr: false,
});

const ANIMATION_MODES = ["idle", "walk", "robot", "run"];

const Experience = ({ experiences = workExperiences }) => {
  const experienceList = experiences.length > 0 ? experiences : workExperiences;
  const stageRef = useRef(null);
  const showCanvas = useInViewOnce(stageRef, "350px");
  const [animationName, setAnimationName] = useState("idle");

  return (
    <section className="c-space my-20">
      <div className="w-full text-white-600">
        <h2 className="head-text">My Work Experience</h2>
        <div className="work-container">
          <div
            ref={stageRef}
            data-reveal=""
            className="work-stage-reveal work-canvas h-[440px] sm:h-[520px] lg:h-[620px] lg:sticky lg:top-24 relative overflow-hidden"
          >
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
            {showCanvas && <ExperienceCanvas animationName={animationName} />}
          </div>
          <div className="work-content">
            <div className="sm:py-10 py-5 sm:px-5 px-2.5">
              {experienceList.map(
                ({ _id, name, pos, duration, title, icon, animation }, idx) => (
                  <div
                    key={_id || `${name}-${idx}`}
                    data-reveal=""
                    style={{ "--reveal-delay": `${idx * 65}ms` }}
                    className="work-item-anim work-content_container group "
                    onClick={() => setAnimationName((animation ?? "idle").toLowerCase())}
                    onPointerOver={() =>
                      setAnimationName((animation ?? "idle").toLowerCase())
                    }
                    onPointerOut={() => setAnimationName("idle")}
                  >
                    <div className="flex flex-col h-full justify-start items-center py-2">
                      <div className="work-content_logo transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        {icon && (
                          <Image
                            src={icon}
                            alt={`${name} logo`}
                            width={48}
                            height={48}
                            sizes="(max-width: 640px) 32px, 48px"
                            unoptimized={icon.startsWith("data:")}
                            className="w-full h-full object-contain"
                          />
                        )}
                      </div>
                      <div className="work-content_bar" />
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
