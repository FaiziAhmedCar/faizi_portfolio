import { Html } from "@react-three/drei";
import React, { useEffect, useState } from "react";
import * as THREE from "three";

const CanvasLoader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const manager = THREE.DefaultLoadingManager;
    const prevOnProgress = manager.onProgress;

    manager.onProgress = (url, loaded, total) => {
      if (prevOnProgress) prevOnProgress(url, loaded, total);
      const pct = total > 0 ? (loaded / total) * 100 : 0;
      queueMicrotask(() => setProgress(pct));
    };

    return () => {
      manager.onProgress = prevOnProgress;
    };
  }, []);
  const pct = Math.min(100, Math.max(0, progress));
  const circumference = 2 * Math.PI * 22;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <Html
      as="div"
      center
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <div className="relative flex items-center justify-center w-14 h-14">
        <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="4"
          />
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke="#818cf8"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={pct > 0 ? dashOffset : circumference * 0.72}
            className={pct > 0 ? "transition-all duration-200" : "animate-spin origin-center"}
          />
        </svg>
        <span className="absolute text-[10px] font-semibold text-white-800">
          {pct > 0 ? `${Math.round(pct)}%` : "..."}
        </span>
      </div>
      <div className="w-28 h-1 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 transition-all duration-200"
          style={{ width: `${pct > 0 ? pct : 35}%` }}
        />
      </div>
      <p className="text-xs text-white-600 font-medium tracking-wide">
        {pct > 0 ? `Loading 3D (${pct.toFixed(0)}%)` : "Loading 3D Scene..."}
      </p>
    </Html>
  );
};

export default CanvasLoader;
