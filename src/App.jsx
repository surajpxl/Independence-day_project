import { useEffect, useState } from "react";
import "./App.css";
import React from "react";
export default function App() {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowText(true), 1000);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-screen overflow-hidden">
      
      {/* Waving Indian Flag with spinning Chakra in the middle */}
      <div className="absolute inset-0 z-0">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="flag-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="33%" stopColor="#FF9933" />
              <stop offset="33%" stopColor="white" />
              <stop offset="66%" stopColor="white" />
              <stop offset="66%" stopColor="#138808" />
            </linearGradient>
            <filter id="wave">
              <feTurbulence id="turbulence" numOctaves="3" seed="2" baseFrequency="0.02 0.05" />
              <feDisplacementMap in="SourceGraphic" scale="25" />
              <animate
                xlinkHref="#turbulence"
                attributeName="baseFrequency"
                dur="6s"
                values="0.02 0.05; 0.03 0.06; 0.02 0.05"
                repeatCount="indefinite"
              />
            </filter>
          </defs>

          {/* Flag background */}
          <rect width="1200" height="800" fill="url(#flag-gradient)" filter="url(#wave)" />

          {/* Spinning Ashoka Chakra */}
          <g transform="translate(600, 400)">
            <image
              href="https://upload.wikimedia.org/wikipedia/commons/1/17/Ashoka_Chakra.svg"
              height="200"
              width="200"
              x="-100"
              y="-100"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 0 0"
                to="360 0 0"
                dur="2s"
                repeatCount="indefinite"
              />
            </image>
          </g>
        </svg>
      </div>

      {/* Fireworks */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="firework-burst"
            style={{
              top: `${Math.random() * 80}%`,
              left: `${Math.random() * 80}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            {[...Array(12)].map((_, j) => {
              const colors = ["#FF9933", "#FFFFFF", "#138808", "#FFD700", "#00BFFF"];
              return (
                <span
                  key={j}
                  className="burst-particle"
                  style={{
                    backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                    transform: `rotate(${(360 / 12) * j}deg) translateY(-10px)`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Balloons */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute balloon z-20"
          style={{
            left: `${Math.random() * 90}%`,
            animationDelay: `${Math.random() * 4}s`,
          }}
        ></div>
      ))}

      {/* Text */}
{showText && (
  <div className="absolute top-1/2 translate-y-[120px] w-full z-40 text-center">
    <h1 className="text-4xl sm:text-6xl font-bold tricolor-text slide-in">
      Happy Independence Day
    </h1>
  </div>
)}


    </div>
  );
}

// ... (other code)
