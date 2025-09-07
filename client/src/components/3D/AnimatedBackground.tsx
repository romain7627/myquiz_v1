import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Torus } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedSphere({ position, color, speed }: { position: [number, number, number], color: string, speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.5;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
    }
  });

  return (
    <Sphere ref={meshRef} position={position} args={[0.5, 32, 32]}>
      <meshStandardMaterial 
        color={color} 
        transparent 
        opacity={0.3}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </Sphere>
  );
}

function AnimatedBox({ position, color, speed }: { position: [number, number, number], color: string, speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed;
      meshRef.current.rotation.z = state.clock.elapsedTime * speed * 0.7;
      meshRef.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * speed) * 0.3;
    }
  });

  return (
    <Box ref={meshRef} position={position} args={[0.8, 0.8, 0.8]}>
      <meshStandardMaterial 
        color={color} 
        transparent 
        opacity={0.2}
        emissive={color}
        emissiveIntensity={0.1}
      />
    </Box>
  );
}

function AnimatedTorus({ position, color, speed }: { position: [number, number, number], color: string, speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed;
      meshRef.current.position.z = position[2] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.2;
    }
  });

  return (
    <Torus ref={meshRef} position={position} args={[1, 0.2, 16, 100]}>
      <meshStandardMaterial 
        color={color} 
        transparent 
        opacity={0.25}
        emissive={color}
        emissiveIntensity={0.15}
      />
    </Torus>
  );
}

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        
        {/* Sphères animées */}
        <AnimatedSphere position={[-4, 2, -3]} color="#ff6b6b" speed={0.5} />
        <AnimatedSphere position={[4, -1, -4]} color="#4ecdc4" speed={0.3} />
        <AnimatedSphere position={[-2, -3, -2]} color="#45b7d1" speed={0.7} />
        <AnimatedSphere position={[3, 3, -5]} color="#96ceb4" speed={0.4} />
        
        {/* Boîtes animées */}
        <AnimatedBox position={[2, 1, -3]} color="#feca57" speed={0.6} />
        <AnimatedBox position={[-3, -2, -4]} color="#ff9ff3" speed={0.2} />
        <AnimatedBox position={[1, 4, -2]} color="#54a0ff" speed={0.8} />
        
        {/* Torus animés */}
        <AnimatedTorus position={[0, 0, -6]} color="#5f27cd" speed={0.4} />
        <AnimatedTorus position={[-5, 1, -1]} color="#00d2d3" speed={0.6} />
        <AnimatedTorus position={[5, -3, -3]} color="#ff6348" speed={0.3} />
      </Canvas>
    </div>
  );
}
