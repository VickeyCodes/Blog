import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="animated-background">
      {/* Floating Particles */}
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      
      {/* Geometric Shapes */}
      <div className="geometric-shape triangle"></div>
      <div className="geometric-shape square"></div>
      <div className="geometric-shape diamond"></div>
      
      {/* Wave Container */}
      <div className="wave-container">
        <div className="wave"></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;
