import React, { useEffect } from "react";
import { useFrame, useGraph } from "@react-three/fiber";
import { useAnimations, useFBX, useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import * as THREE from "three";
import { cloudifyUrl } from "../lib/cloudify";

const Character = ({ animationName = "idle", groundY, surfaceRef, ...props }) => {
  const group = React.useRef();
  const modelRef = React.useRef();
  const shoesRef = React.useRef();
  const velocityY = React.useRef(0);
  const isGrounded = React.useRef(false);
  const raycaster = React.useMemo(() => new THREE.Raycaster(), []);
  const rayOrigin = React.useMemo(() => new THREE.Vector3(), []);
  const downDir = React.useMemo(() => new THREE.Vector3(0, -1, 0), []);
  const tempVec = React.useMemo(() => new THREE.Vector3(), []);
  const tempBox = React.useMemo(() => new THREE.Box3(), []);
  const { scene } = useGLTF(cloudifyUrl("/models/animations/character.glb"));
  const clone = React.useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes, materials } = useGraph(clone);

  const upperBodyBones = React.useMemo(() => {
    const found = [];
    clone.traverse((obj) => {
      if (obj.isBone && /hand|head|neck|spine|chest|arm|hips/i.test(obj.name)) {
        found.push(obj);
      }
    });
    return found;
  }, [clone]);

  const { animations: idleAnimations } = useFBX(cloudifyUrl("/models/animations/idle.fbx"));
  const { animations: startWalkAnimations } = useFBX(
    cloudifyUrl("/models/animations/Start_Walking.fbx")
  );
  const { animations: robotDanceAnimations } = useFBX(
    cloudifyUrl("/models/animations/Robot_Dance.fbx")
  );
  const { animations: turnToRunAnimations } = useFBX(
    cloudifyUrl("/models/animations/Turn_To_Running.fbx")
  );
  const { animations: breakDanceAnimations } = useFBX(
    cloudifyUrl("/models/animations/Breakdance_Spin.fbx")
  );

  idleAnimations[0].name = "idle";
  startWalkAnimations[0].name = "walk";
  robotDanceAnimations[0].name = "robot";
  turnToRunAnimations[0].name = "run";
  breakDanceAnimations[0].name = "spin";

  // Keep character centered on the standing platform during locomotion clips
  [startWalkAnimations[0], turnToRunAnimations[0], robotDanceAnimations[0], breakDanceAnimations[0]].forEach((clip) => {
    clip.tracks.forEach((track) => {
      if (track.name.endsWith(".position")) {
        for (let i = 0; i < track.values.length; i += 3) {
          track.values[i] = 0;     // X
          track.values[i + 2] = 0; // Z
        }
      }
    });
  });

  const { actions } = useAnimations(
    [
      idleAnimations[0],
      startWalkAnimations[0],
      robotDanceAnimations[0],
      turnToRunAnimations[0],
      breakDanceAnimations[0],
    ],
    group
  );
  useEffect(() => {
    const action = actions[animationName] || actions.idle;
    if (!action) return;
    action.reset().fadeIn(0.5).play();
    return () => {
      action.fadeOut(0.5);
    };
  }, [animationName, actions]);

  useFrame((_, delta) => {
    if (!group.current || !modelRef.current || !shoesRef.current) return;

    const dt = Math.min(delta, 0.05);
    const GRAVITY = -9.81;
    const scaleY = group.current.scale.y || 1;

    // Apply gravity
    velocityY.current += GRAVITY * dt;
    modelRef.current.position.y += (velocityY.current * dt) / scaleY;

    // Update world matrices & compute exact skinned shoe bounding box in world space
    group.current.updateMatrixWorld(true);
    shoesRef.current.skeleton?.update();
    shoesRef.current.computeBoundingBox();

    if (!shoesRef.current.boundingBox || shoesRef.current.boundingBox.isEmpty()) return;

    tempBox.copy(shoesRef.current.boundingBox).applyMatrix4(shoesRef.current.matrixWorld);
    if (!Number.isFinite(tempBox.min.y)) return;

    let lowestY = tempBox.min.y;
    let lowestX = (tempBox.min.x + tempBox.max.x) * 0.5;
    let lowestZ = (tempBox.min.z + tempBox.max.z) * 0.5;

    // Also guard hands/head/torso during inverted animations like Breakdance_Spin
    for (const bone of upperBodyBones) {
      bone.getWorldPosition(tempVec);
      const yWithPad = tempVec.y - 0.05;
      if (yWithPad < lowestY) {
        lowestY = yWithPad;
        lowestX = tempVec.x;
        lowestZ = tempVec.z;
      }
    }

    let surfaceY = groundY ?? props.position?.[1] ?? 0;
    if (surfaceRef?.current) {
      rayOrigin.set(lowestX, lowestY + 2.0, lowestZ);
      raycaster.set(rayOrigin, downDir);
      const hits = raycaster.intersectObject(surfaceRef.current, true);
      if (hits.length > 0) {
        surfaceY = hits[0].point.y + 0.001;
      } else {
        isGrounded.current = false;
        return;
      }
    }

    if (lowestY <= surfaceY || (isGrounded.current && lowestY - surfaceY < 0.25)) {
      modelRef.current.position.y += (surfaceY - lowestY) / scaleY;
      velocityY.current = 0;
      isGrounded.current = true;
    }
  });

  return (
    <group {...props} dispose={null} ref={group}>
      <group ref={modelRef}>
      <primitive
        object={nodes.GLTF_created_0_rootJoint}
        
      />
      <skinnedMesh
        castShadow
        receiveShadow
        geometry={nodes.Object_7.geometry}
        material={materials.N00_000_00_Body_00_SKIN_Instance}
        skeleton={nodes.Object_7.skeleton}
        
      />
      <skinnedMesh
        castShadow
        receiveShadow
        geometry={nodes.Object_8.geometry}
        material={materials.N00_001_02_Bottoms_01_CLOTH_Instance}
        skeleton={nodes.Object_8.skeleton}
        
      />
      <skinnedMesh
        ref={shoesRef}
        castShadow
        receiveShadow
        geometry={nodes.Object_9.geometry}
        material={materials.N00_004_01_Shoes_01_CLOTH_Instance}
        skeleton={nodes.Object_9.skeleton}
        
      />
      <skinnedMesh
        castShadow
        receiveShadow
        geometry={nodes.Object_10.geometry}
        material={materials.N00_005_01_Tops_01_CLOTH_Instance}
        skeleton={nodes.Object_10.skeleton}
      />
      <skinnedMesh
        castShadow
        geometry={nodes.Object_11.geometry}
        material={materials.N00_000_00_HairBack_00_HAIR_Instance}
        skeleton={nodes.Object_11.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Object_13.geometry}
        material={materials.N00_000_00_FaceMouth_00_FACE_Instance}
        skeleton={nodes.Object_13.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Object_14.geometry}
        material={materials.N00_000_00_EyeIris_00_EYE_Instance}
        skeleton={nodes.Object_14.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Object_15.geometry}
        material={materials.N00_000_00_EyeHighlight_00_EYE_Instance}
        skeleton={nodes.Object_15.skeleton}
      />
      <skinnedMesh
        castShadow
        geometry={nodes.Object_16.geometry}
        material={materials.N00_000_00_Face_00_SKIN_Instance}
        skeleton={nodes.Object_16.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Object_17.geometry}
        material={materials.N00_000_00_EyeWhite_00_EYE_Instance}
        skeleton={nodes.Object_17.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Object_18.geometry}
        material={materials.N00_000_00_FaceBrow_00_FACE_Instance}
        skeleton={nodes.Object_18.skeleton}
      />
      <skinnedMesh
        geometry={nodes.Object_19.geometry}
        material={materials.N00_000_00_FaceEyeline_00_FACE_Instance}
        skeleton={nodes.Object_19.skeleton}
      />
      <skinnedMesh
        castShadow
        geometry={nodes.Object_21.geometry}
        material={materials.N00_000_Hair_00_HAIR_Instance}
        skeleton={nodes.Object_21.skeleton}
      />
      </group>
    </group>
  );
};

if (typeof window !== "undefined") {
  useGLTF.preload(cloudifyUrl("/models/animations/character.glb"));
}
export default Character;
