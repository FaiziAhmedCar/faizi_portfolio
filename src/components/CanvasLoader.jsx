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
  return (
    <Html
      as="div"
      center
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <span className="canvas-loader" />
      <p
        style={{
          fontSize: 14,
          color: "#f1f1f1",
          fontWeight: 800,
          marginTop: 40,
        }}
      >
       {progress != 0 ? `${progress.toFixed(2)}%` : "Loading..." }
      </p>
    </Html>
  );
};

export default CanvasLoader;
