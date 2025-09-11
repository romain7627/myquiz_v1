import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Torus, Octahedron } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface MorphingShapeProps {
  className?: string;
  colors?: string[];
  morphSpeed?: number;
  rotationSpeed?: number;
}

function MorphingShapeMesh({ colors = ["#ff6b6b", "#4ecdc4", "#45b7d1"], morphSpeed = 0.5, rotationSpeed = 0.3 }: { colors?: string[], morphSpeed?: number, rotationSpeed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [currentShape, setCurrentShape] = useState(0);
  const [currentColor, setCurrentColor] = useState(0);
  
  const shapes = [
    { component: Sphere, args: [1, 32, 32] },
    { component: Box, args: [1.5, 1.5, 1.5] },
    { component: Torus, args: [1, 0.4, 16, 100] },
    { component: Octahedron, args: [1.2] }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentShape((prev) => (prev + 1) % shapes.length);
      setCurrentColor((prev) => (prev + 1) % colors.length);
    }, 3000 / morphSpeed);
    
    return () => clearInterval(interval);
  }, [morphSpeed, shapes.length, colors.length]);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * rotationSpeed;
      meshRef.current.rotation.y = state.clock.elapsedTime * rotationSpeed * 0.7;
      meshRef.current.rotation.z = state.clock.elapsedTime * rotationSpeed * 0.3;
    }
  });

  const CurrentShape = shapes[currentShape].component;

  return (
    <CurrentShape ref={meshRef} args={shapes[currentShape].args}>
      <meshStandardMaterial 
        color={colors[currentColor]}
        transparent
        opacity={0.8}
        roughness={0.2}
        metalness={0.8}
        emissive={colors[currentColor]}
        emissiveIntensity={0.2}
      />
    </CurrentShape>
  );
}

export default function MorphingShape({ 
  className = "", 
  colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#feca57"],
  morphSpeed = 0.5,
  rotationSpeed = 0.3
}: MorphingShapeProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative z-10 w-full h-full">
        <Canvas camera={{ position: [0, 0, 4], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <MorphingShapeMesh colors={colors} morphSpeed={morphSpeed} rotationSpeed={rotationSpeed} />
        </Canvas>
      </div>
    </motion.div>
  );
}
