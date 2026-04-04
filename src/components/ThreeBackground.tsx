import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, PerspectiveCamera, MeshDistortMaterial, Text } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, color, speed, rotationSpeed }: { position: [number, number, number], color: string, speed: number, rotationSpeed: number }) => {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    mesh.current.position.y += Math.sin(time * speed) * 0.01;
    mesh.current.rotation.x += rotationSpeed * 0.01;
    mesh.current.rotation.y += rotationSpeed * 0.01;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={mesh} position={position}>
        <boxGeometry args={[1, 1, 1]} />
        <MeshDistortMaterial color={color} speed={2} distort={0.4} />
      </mesh>
    </Float>
  );
};

const FloatingBook = ({ position, color, speed }: { position: [number, number, number], color: string, speed: number }) => {
  const mesh = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    mesh.current.position.y += Math.sin(time * speed) * 0.005;
    mesh.current.rotation.y += 0.005;
  });

  return (
    <group ref={mesh} position={position}>
      {/* Book Cover */}
      <mesh>
        <boxGeometry args={[1.5, 2, 0.2]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Book Pages */}
      <mesh position={[0, 0, 0.11]}>
        <boxGeometry args={[1.4, 1.9, 0.05]} />
        <meshStandardMaterial color="white" />
      </mesh>
    </group>
  );
};

const SuccessParticles = () => {
  const count = 100;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return pos;
  }, []);

  const points = useRef<THREE.Points>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    points.current.rotation.y = time * 0.05;
    points.current.rotation.x = time * 0.02;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#fbbf24" transparent opacity={0.6} />
    </points>
  );
};

export const ThreeBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-slate-950">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 20]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />

        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <FloatingShape position={[-10, 5, -5]} color="#1e3a8a" speed={1} rotationSpeed={0.5} />
        <FloatingShape position={[12, -8, -10]} color="#fbbf24" speed={1.5} rotationSpeed={0.8} />
        <FloatingShape position={[-15, -10, -15]} color="#ef4444" speed={0.8} rotationSpeed={0.3} />

        <FloatingBook position={[-5, -5, 5]} color="#1e3a8a" speed={1} />
        <FloatingBook position={[8, 4, 2]} color="#fbbf24" speed={1.2} />
        <FloatingBook position={[-12, 0, -5]} color="#ef4444" speed={0.9} />

        <SuccessParticles />
      </Canvas>
    </div>
  );
};
