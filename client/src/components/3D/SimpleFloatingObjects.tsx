import React from 'react';

export default function SimpleFloatingObjects() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Formes géométriques flottantes */}
      <div className="absolute top-20 left-20 w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg opacity-30 transform rotate-45 animate-spin" style={{ animationDuration: '8s' }}></div>
      <div className="absolute top-32 right-32 w-6 h-6 bg-gradient-to-br from-pink-400 to-red-500 rounded-full opacity-40 animate-bounce" style={{ animationDuration: '3s' }}></div>
      <div className="absolute bottom-32 left-32 w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 transform rotate-12 opacity-25 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-50 animate-ping" style={{ animationDuration: '4s' }}></div>
      <div className="absolute top-1/2 left-16 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg opacity-35 transform -rotate-12 animate-spin" style={{ animationDuration: '6s' }}></div>
      <div className="absolute top-1/3 right-16 w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-30 animate-bounce" style={{ animationDuration: '5s' }}></div>
    </div>
  );
}
