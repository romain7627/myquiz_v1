import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

interface HolographicTextProps {
  text: string;
  className?: string;
  size?: number;
  color?: string;
  speed?: number;
}

function HolographicTextMesh({ text, size = 1, color = "#4ecdc4", speed = 0.5 }: { text: string, size?: number, color?: string, speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * speed;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * speed * 2) * 0.1;
    }
  });

  return (
    <Center>
      <Text3D
        ref={meshRef}
        font="/fonts/helvetiker_regular.typeface.json"
        size={size}
        height={0.1}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelOffset={0}
        bevelSegments={5}
      >
        {text}
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.9}
          roughness={0.1}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </Text3D>
    </Center>
  );
}

export default function HolographicText({ 
  text, 
  className = "", 
  size = 1, 
  color = "#4ecdc4",
  speed = 0.5
}: HolographicTextProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="relative z-10">
        <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
          {text}
        </div>
      </div>
      
      <div className="absolute inset-0 -z-10 opacity-30">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <HolographicTextMesh text={text} size={size} color={color} speed={speed} />
        </Canvas>
      </div>
    </motion.div>
  );
}
