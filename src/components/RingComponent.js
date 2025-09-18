import React from 'react';

const RingComponent = () => {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" className="ring-svg">
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f4e4bc" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#b8860b" />
        </linearGradient>
        <radialGradient id="diamondGradient" cx="50%" cy="30%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e6f3ff" />
          <stop offset="100%" stopColor="#b3d9ff" />
        </radialGradient>
      </defs>
      
      {/* Ring band */}
      <ellipse cx="100" cy="140" rx="60" ry="15" fill="url(#goldGradient)" />
      <ellipse cx="100" cy="135" rx="60" ry="15" fill="url(#goldGradient)" />
      <ellipse cx="100" cy="130" rx="45" ry="12" fill="#1a1a1a" />
      
      {/* Diamond */}
      <polygon 
        points="100,60 85,90 100,120 115,90" 
        fill="url(#diamondGradient)"
        stroke="#d4af37"
        strokeWidth="1"
      />
      
      {/* Diamond facets */}
      <polygon points="100,60 92,75 100,90 108,75" fill="#ffffff" opacity="0.8" />
      <polygon points="100,90 92,105 100,120 108,105" fill="#e6f3ff" opacity="0.6" />
    </svg>
  );
};

export default RingComponent;