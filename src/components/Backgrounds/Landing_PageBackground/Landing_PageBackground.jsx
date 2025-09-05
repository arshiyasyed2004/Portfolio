import React, { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, useAnimations, Stars } from '@react-three/drei';

// Component to load and display GLB model with animation
const SolarSystem = () => {
  const { scene, animations } = useGLTF('/3DModels/solar_system_animation.glb');
  const { actions } = useAnimations(animations, scene);

  useEffect(() => {
    if (actions) {
      const firstAction = Object.values(actions)[0];
      if (firstAction) firstAction.play();
    }
  }, [actions]);

  return (
    <group position={[0, -2, 0]} scale={3}>
      <primitive object={scene} />
    </group>
  );
};

const Landing_PageBackground = () => {
  return (
    <div className="absolute top-0 left-0 w-screen h-screen m-0 p-0">
      <Canvas
        style={{ width: "100vw", height: "100vh" }}
        camera={{ position: [125, 20, 0], fov: 45 }}
      >
        {/* Background Stars */}
        <Stars radius={200} depth={60} count={20000} factor={7} fade speed={2} />

        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={1.2} />

        {/* 3D Model with Animation */}
        <Suspense fallback={null}>
          <SolarSystem />
        </Suspense>

        {/* Controls */}
        <OrbitControls enableZoom={true} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
};

export default Landing_PageBackground;

// Preload the model
useGLTF.preload('/3DModels/solar_system_animation.glb');
