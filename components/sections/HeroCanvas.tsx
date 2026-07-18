"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const { positions } = useMemo(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 700;
    const count = isMobile ? 500 : 1400;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    return { positions: pos };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    
    // Rotate particles
    pointsRef.current.rotation.y += 0.0007;
    pointsRef.current.rotation.x += 0.0002;

    // Mouse follow
    const targetX = mouse.x * 1.6;
    const targetY = -mouse.y * 1.2;

    state.camera.position.x += (targetX - state.camera.position.x) * 0.02;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.02;
    state.camera.lookAt(0, 0, 0);
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    setMouse({ x, y });
  };

  return (
    <points ref={pointsRef} onPointerMove={handlePointerMove}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={0x6f8dff}
        size={0.045}
        transparent
        opacity={0.75}
      />
    </points>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0 opacity-90 mix-blend-screen pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 12], fov: 60 }}>
        <Particles />
      </Canvas>
    </div>
  );
}
