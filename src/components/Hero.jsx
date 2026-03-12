import React from 'react';

const Hero = ({ onNavigate }) => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Deepak Jangid </span>
          </h1>
          <p className="hero-subtitle">Full Stack Developer & Creative Problem Solver</p>
          <p className="hero-description">
            Expertise in React, Next.js, Tailwind CSS, JavaScript, and Node.js,
            with a commitment to addressing real-world challenges through clean
            UI and innovative design.
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => onNavigate('projects')}
            >
              View My Work
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => onNavigate('contact')}
            >
              Get In Touch
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-placeholder">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="80" fill="#6366f1" />
              <text
                x="100"
                y="120"
                fontSize="60"
                fill="white"
                textAnchor="middle"
                fontFamily="Arial"
              >
                DJ
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
