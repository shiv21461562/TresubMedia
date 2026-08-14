import React, { useEffect, useState } from "react";
import logo from "../../assets/logo/logoFinalllllllll.png";
import "./IntroLoader.css";

function IntroLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);

useEffect(() => {
  const duration = 2500;
  const intervalTime = 25;
  const increment = 100 / (duration / intervalTime);

  const interval = setInterval(() => {
    setProgress((prev) => {
      const next = prev + increment;

      if (next >= 100) {
        clearInterval(interval);
        return 100;
      }

      return next;
    });
  }, intervalTime);

  const timer = setTimeout(() => {
    onComplete();
  }, duration + 500);

  return () => {
    clearInterval(interval);
    clearTimeout(timer);
  };
}, [onComplete]);

  return (
    <div className="intro-loader">
      <div className="loader-scene">
        {/* 3D Rings */}
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="orbit orbit-three"></div>

        {/* Orbit Dots */}
        <span className="orbit-dot dot-one"></span>
        <span className="orbit-dot dot-two"></span>
        <span className="orbit-dot dot-three"></span>

        {/* Logo */}
        <div className="intro-logo-wrapper">
          <img src={logo} alt="Tresub Media" className="intro-logo" />
        </div>
      </div>

      {/* Progress */}
      <div className="intro-loader-box">
        <div className="loader-status">
          <span>LOADING WEBSITE</span>

          <span className="loader-percent">{Math.floor(progress)}%</span>
        </div>

        <div className="intro-loader-line">
          <div
            className="intro-loader-progress"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default IntroLoader;
