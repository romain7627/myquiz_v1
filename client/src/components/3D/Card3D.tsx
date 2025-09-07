import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Text, Center } from '@react-three/drei';
import * as THREE from 'three';

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  hoverScale?: number;
  rotationSpeed?: number;
  color?: string;
}

function Card3DMesh({ hoverScale = 1.1, rotationSpeed = 0.5, color = "#4ecdc4" }: { hoverScale?: number, rotationSpeed?: number, color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * rotationSpeed;
      meshRef.current.scale.setScalar(hovered ? hoverScale : 1);
    }
  });

  return (
    <Box
      ref={meshRef}
      args={[3, 2, 0.2]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial 
        color={color} 
        transparent 
        opacity={0.8}
        roughness={0.2}
        metalness={0.8}
      />
    </Box>
  );
}

export default function Card3D({ 
  children, 
  className = "", 
  hoverScale = 1.1, 
  rotationSpeed = 0.5,
  color = "#4ecdc4"
}: Card3DProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative z-10 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl">
        {children}
      </div>
      
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Card3DMesh hoverScale={hoverScale} rotationSpeed={rotationSpeed} color={color} />
        </Canvas>
      </div>
    </motion.div>
  );
}
