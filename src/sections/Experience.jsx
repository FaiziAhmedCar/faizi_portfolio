'use client';

import { Canvas } from "@react-three/fiber";
import React, { Suspense, useState } from "react";
import { workExperiences } from "../constants";
import { OrbitControls} from "@react-three/drei";
import CanvasLoader from "./../components/CanvasLoader";
import Character from "./../components/Character";

const Experience = ({ experiences = workExperiences }) => {
  const experienceList = experiences.length > 0 ? experiences : workExperiences;
  const [, setAnimationName] = useState("idle");
  return (
    <section className="c-space my-20">
      <div className="w-full text-white-600">
        <h3 className="head-text">My Work Experience</h3>
        <div className="work-container">
          <div className="work-canvas">
            <Canvas>
              <Suspense fallback={<CanvasLoader />}>
                <ambientLight intensity={1} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={10} />
                <directionalLight position={[10, 10, 10]} intensity={0.5} />
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  maxPolarAngle={Math.PI / 2}
                />

                <Character
                  position={[0, -2.9, 0]}
                  scale={3.5}
                  rotation={[0, 3.2, 0]}
                  // animationName={animationName}
                />
              </Suspense>
            </Canvas>
          </div>
          <div className="work-content">
            <div className="sm:py-10 py-5 sm:px-5 px-2.5">
              {experienceList.map(
                ({ _id, id, name, pos, duration, title, icon, animation }) => (
                  <div
                    key={_id || id}
                    className="work-content_container group "
                    onClick={() => setAnimationName((animation ?? "idle").toLowerCase())}
                    onPointerOver={() =>
                      setAnimationName((animation ?? "idle").toLowerCase())
                    }
                    onPointerOut={() => setAnimationName("idle")}
                  >
                    <div className="flex flex-col h-full justify-start items-center py-2">
                      <div className="work-content_logo">
                        <img src={icon} alt="logo" className="w-full h-full" />
                      </div>
                      <div className="work-content_bar" />
                    </div>
                    <div className="sm:p-5 px-2.5 py-5">
                      <p className="font-bold text-white-800">{name}</p>
                      <p className=" text-sm  mb-5">
                        {pos} --{duration}
                      </p>
                      <p className="group-hover:text-white transition ease-in-out duration-500">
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
