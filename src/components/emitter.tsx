'use client';

import * as THREE from 'three';
import { forwardRef, useState, useEffect, ForwardedRef, JSX } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import { EffectComposer, GodRays, Bloom } from '@react-three/postprocessing';
import { easing } from 'maath';

export default function EmitterCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 30], fov: 35, near: 1, far: 60 }} gl={{ antialias: false }}>
      <color attach='background' args={['#050505']} />
      <ambientLight />

      {/* The screen (video + godrays) */}
      <Screen />

      {/* <Floor /> */}

      <Rig />
    </Canvas>
  );
}

function Rig() {
  useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [
        5 + state.pointer.x * 0.3,
        0 + state.pointer.y * 0.3,
        18 + Math.atan2(state.pointer.x, state.pointer.y) * 0.8,
      ],
      0.4,
      delta
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

const Floor = () => (
  <mesh position={[0, -5.02, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
    <planeGeometry args={[50, 50]} />
    <MeshReflectorMaterial
      blur={[300, 50]}
      resolution={1024}
      mixBlur={1}
      mixStrength={100}
      roughness={1}
      depthScale={1.2}
      minDepthThreshold={0.4}
      maxDepthThreshold={1.4}
      color='#202020'
      metalness={0.8}
    />
  </mesh>
);

type EmitterProps = JSX.IntrinsicElements['mesh'];

/**
 * Emitter: Renders a video texture as a plane
 */
const Emitter = forwardRef<THREE.Mesh, EmitterProps>((props, ref: ForwardedRef<THREE.Mesh>) => {
  const [video] = useState<HTMLVideoElement>(() =>
    Object.assign(document.createElement('video'), {
      src: '/1761637633011279.mp4',
      crossOrigin: 'anonymous',
      loop: true,
      muted: true,
    })
  );

  useEffect(() => {
    video.play().catch(() => {
      console.warn('Autoplay prevented. User interaction required.');
    });
  }, [video]);

  return (
    <mesh ref={ref} position={[2, 0, -16]} {...props}>
      {/* 👆 moved video mesh to the right-hand side */}
      <planeGeometry args={[16, 10]} />
      <meshBasicMaterial>
        <videoTexture attach='map' args={[video]} colorSpace={THREE.SRGBColorSpace} />
      </meshBasicMaterial>

      {/* Black border plane behind video */}
      <mesh scale={[16.05, 10.05, 1]} position={[0, 0, -0.01]}>
        <planeGeometry />
        <meshBasicMaterial color='black' />
      </mesh>
    </mesh>
  );
});

Emitter.displayName = 'Emitter';

function Screen() {
  const [material, setMaterial] = useState<THREE.Mesh | null>(null);

  return (
    <>
      <Emitter ref={setMaterial} />
      {material && (
        <EffectComposer enableNormalPass={false} multisampling={8}>
          <GodRays sun={material} exposure={0.34} decay={0.8} blur />
          <Bloom luminanceThreshold={0} mipmapBlur luminanceSmoothing={0.0} intensity={1} />
        </EffectComposer>
      )}
    </>
  );
}
