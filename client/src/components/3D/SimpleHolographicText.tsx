import React from 'react';

interface SimpleHolographicTextProps {
  text: string;
  className?: string;
  color?: string;
}

export default function SimpleHolographicText({ 
  text, 
  className = "", 
  color = "#4ecdc4"
}: SimpleHolographicTextProps) {
  return (
    <div className={`relative ${className}`}>
      <h1 
        className="text-4xl font-bold text-center"
        style={{
          background: `linear-gradient(135deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #feca57, #ff9ff3)`,
          backgroundSize: '200% 200%',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textShadow: `0 0 30px ${color}50`,
          animation: 'gradient-shift 3s ease infinite'
        }}
      >
        {text}
      </h1>
      
      <style jsx>{`
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}
