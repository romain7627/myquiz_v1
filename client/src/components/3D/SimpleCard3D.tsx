import React from 'react';

interface SimpleCard3DProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
}

export default function SimpleCard3D({ 
  children, 
  className = "", 
  color = "#4ecdc4"
}: SimpleCard3DProps) {
  return (
    <div className={`relative ${className}`}>
      <div 
        className="relative z-10 p-6 bg-white/90 backdrop-blur-sm rounded-2xl border border-white/30 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 hover:-translate-y-2"
        style={{
          background: `linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7))`,
          boxShadow: `0 20px 40px rgba(0,0,0,0.1), 0 10px 20px rgba(0,0,0,0.05), 0 0 0 1px rgba(255,255,255,0.2)`
        }}
      >
        {children}
      </div>
      
      {/* Effet de profondeur 3D */}
      <div 
        className="absolute inset-0 -z-10 rounded-2xl opacity-20"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}dd)`,
          transform: 'translate(4px, 4px)',
          filter: 'blur(2px)'
        }}
      ></div>
    </div>
  );
}
