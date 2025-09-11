import React, { useState, useEffect } from 'react';

interface SimpleMorphingShapeProps {
  className?: string;
  colors?: string[];
  morphSpeed?: number;
}

export default function SimpleMorphingShape({ 
  className = "", 
  colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#feca57"],
  morphSpeed = 0.5
}: SimpleMorphingShapeProps) {
  const [currentShape, setCurrentShape] = useState(0);
  const [currentColor, setCurrentColor] = useState(0);
  
  const shapes = [
    { borderRadius: '50%', transform: 'rotate(0deg)' },
    { borderRadius: '0%', transform: 'rotate(45deg)' },
    { borderRadius: '20%', transform: 'rotate(90deg)' },
    { borderRadius: '30%', transform: 'rotate(135deg)' }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentShape((prev) => (prev + 1) % shapes.length);
      setCurrentColor((prev) => (prev + 1) % colors.length);
    }, 3000 / morphSpeed);
    
    return () => clearInterval(interval);
  }, [morphSpeed, shapes.length, colors.length]);
  
  return (
    <div className={`relative ${className}`}>
      <div 
        className="w-full h-full transition-all duration-1000 ease-in-out animate-spin"
        style={{
          ...shapes[currentShape],
          backgroundColor: colors[currentColor],
          opacity: 0.3,
          animationDuration: '4s'
        }}
      />
    </div>
  );
}
