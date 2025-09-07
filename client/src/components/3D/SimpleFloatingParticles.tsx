import React from 'react';

export default function SimpleFloatingParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Particules CSS animées */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-purple-400 rounded-full opacity-40 animate-bounce"></div>
      <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-pink-400 rounded-full opacity-50 animate-ping"></div>
      <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-cyan-400 rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/2 w-1 h-1 bg-yellow-400 rounded-full opacity-40 animate-bounce"></div>
      <div className="absolute top-3/4 left-1/2 w-2 h-2 bg-green-400 rounded-full opacity-50 animate-ping"></div>
      
      {/* Gradients animés en arrière-plan */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-30"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-50 via-yellow-50 to-green-50 opacity-20"></div>
    </div>
  );
}
