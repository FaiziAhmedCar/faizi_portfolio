import React from "react";
import { Float, useGLTF } from "@react-three/drei";
import { cloudifyUrl } from "../lib/cloudify";

const ReactLogo = (props) => {
  const { nodes, materials } = useGLTF(cloudifyUrl("/models/react.glb"));
  return (
    <Float  speed={3.5} dispose={null}>
      <group  {...props} >
        <mesh
          geometry={nodes["React-Logo_Material002_0"].geometry}
          material={materials["Material.002"]}
          // position={[0, 0.079, 0.181]}
          // rotation={[0, 0, -Math.PI / 2]}
          // scale={[0.392, 0.392, 0.527]}
        />
      </group>
    </Float>
  );
};

if (typeof window !== "undefined") {
  useGLTF.preload(cloudifyUrl("/models/react.glb"));
}

export default ReactLogo;
