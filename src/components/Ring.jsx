import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useCallback, useEffect, useRef } from 'react';
import { cloudifyUrl } from '../lib/cloudify';

const Rings = ({ position }) => {
  const refList = useRef([]);
  const getRef = useCallback((mesh) => {
    if (mesh && !refList.current.includes(mesh)) {
      refList.current.push(mesh);
    }
  }, []);

  const texture = useTexture(cloudifyUrl('textures/rings.png'));

  useEffect(() => {
    refList.current.forEach((r) => {
      r.position.set(position[0], position[1], position[2]);
    });
  }, [position]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refList.current.forEach((r, idx) => {
      const phase = t * 0.9 - idx * 0.15;
      r.rotation.y = phase;
      r.rotation.x = -phase;
    });
  });

  return (
    // <Center>
      <group scale={0.5}>
        {Array.from({ length: 5 }, (_, index) => (
          <mesh key={index} ref={getRef}>
            <torusGeometry args={[(index + 1) * 0.6, 0.1]}></torusGeometry>
            <meshMatcapMaterial matcap={texture} toneMapped={false} />
          </mesh>
        ))}
      </group>
    // </Center>
  );
};

export default Rings;