// components/GamingBackground.jsx
import React from "react";

const icons = [
  "/assets/background/mario.png",
  "/assets/background/goomba.png",
  "/assets/background/coin.png",
  "/assets/background/monster.png",
  "/assets/background/mushroom.png",
];

const GamingBackground = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => {
        const size = Math.floor(Math.random() * 40) + 20;
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 10 + 10;
        const icon = icons[i % icons.length];

        return (
          <img
            key={i}
            src={icon}
            alt="bg-icon"
            style={{
              width: size,
              height: size,
              position: "absolute",
              top: `-${size}px`,
              left: `${left}%`,
              animation: `float-down ${duration}s linear ${delay}s infinite`,
              opacity: 0.4,
            }}
          />
        );
      })}
    </div>
  );
};

export default GamingBackground;
