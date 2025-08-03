import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const AnimatedBackground = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="glitchy-arcade-bg"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        background: {
          color: "#0a0a0a", // dark pixel-style background
        },
        particles: {
          number: {
            value: 100,
            density: { enable: true, area: 800 },
          },
          color: {
            value: ["#ff00ff", "#00ffff", "#ffff00"], // glitchy RGB neon
          },
          shape: {
            type: ["circle", "square", "triangle"],
          },
          opacity: {
            value: 0.7,
            random: true,
            anim: {
              enable: true,
              speed: 0.5,
              opacity_min: 0.3,
              sync: false,
            },
          },
          size: {
            value: { min: 1, max: 4 },
          },
          move: {
            enable: true,
            speed: 1.5,
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "bounce" },
            trail: {
              enable: true,
              length: 5,
              fillColor: "#000000",
            },
          },
          links: {
            enable: true,
            distance: 120,
            color: "#ff00ff", // neon pink links
            opacity: 0.4,
            width: 1,
          },
        },
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "repulse", // glitchy repulse effect on hover
            },
            onClick: {
              enable: true,
              mode: "push", // arcade-style burst effect
            },
          },
          modes: {
            repulse: {
              distance: 150,
              duration: 0.4,
            },
            push: {
              quantity: 4,
            },
          },
        },
        detectRetina: true,
      }}
    />
  );
};

export default AnimatedBackground;
