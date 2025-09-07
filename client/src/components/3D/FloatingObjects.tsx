import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Sphere, Torus, Text3D, Center } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function FloatingCube({ position, color }: { position: [number, number, number], color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.5;
    }
  });

  return (
    <Box ref={meshRef} position={position} args={[1, 1, 1]}>
      <meshStandardMaterial color={color} transparent opacity={0.7} />
    </Box>
  );
}

function FloatingSphere({ position, color }: { position: [number, number, number], color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      meshRef.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} position={position} args={[0.8, 32, 32]}>
      <meshStandardMaterial color={color} transparent opacity={0.6} />
    </Sphere>
  );
}

function FloatingTorus({ position, color }: { position: [number, number, number], color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2;
      meshRef.current.position.z = position[2] + Math.cos(state.clock.elapsedTime * 0.4) * 0.4;
    }
  });

  return (
    <Torus ref={meshRef} position={position} args={[1, 0.3, 16, 100]}>
      <meshStandardMaterial color={color} transparent opacity={0.5} />
    </Torus>
  );
}

export default function FloatingObjects() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        
        <FloatingCube position={[-3, 2, -2]} color="#ff6b6b" />
        <FloatingCube position={[3, -1, -3]} color="#4ecdc4" />
        <FloatingCube position={[-2, -2, -1]} color="#45b7d1" />
        
        <FloatingSphere position={[2, 3, -4]} color="#96ceb4" />
        <FloatingSphere position={[-4, 1, -2]} color="#feca57" />
        <FloatingSphere position={[1, -3, -3]} color="#ff9ff3" />
        
        <FloatingTorus position={[0, 0, -5]} color="#54a0ff" />
        <FloatingTorus position={[-5, 2, -1]} color="#5f27cd" />
        <FloatingTorus position={[4, -2, -4]} color="#00d2d3" />
      </Canvas>
    </div>
  );
}
