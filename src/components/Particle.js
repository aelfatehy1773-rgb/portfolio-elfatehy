import React from "react";
import Particles from "react-tsparticles";

function Particle() {
  return (
    <Particles
      id="tsparticles"
      options={{
        particles: {
          number: {
            value: 50,
            density: {
              enable: true,
              area: 800,
            },
          },

          color: {
            value: "#c084f5", // 💜 purple theme
          },

          shape: {
            type: "circle",
          },

          opacity: {
            value: 0.3,
          },

          size: {
            value: 3,
            random: true,
          },

          links: {
            enable: true,
            distance: 150,
            color: "#c084f5",
            opacity: 0.2,
            width: 1,
          },

          move: {
            enable: true,
            speed: 0.8, // 🧠 slow = clean
            direction: "none",
            outModes: {
              default: "out",
            },
          },
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
            onClick: {
              enable: false,
            },
          },
          modes: {
            grab: {
              distance: 120,
              links: {
                opacity: 0.3,
              },
            },
          },
        },

        fullScreen: {
  enable: true,
  zIndex: -10,   // 🔥 très important
},

        background: {
          color: "#0b0b0b", // ⚫ clean dark
        },

        detectRetina: true,
      }}
    />
  );
}

export default Particle;
