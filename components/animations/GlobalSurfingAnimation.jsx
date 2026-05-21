"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function GlobalSurfingAnimation() {
  const containerRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    // Add scroll event listener for parallax effect
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollY = window.scrollY || window.pageYOffset;
        const parallax = scrollY * 0.5;
        containerRef.current.style.transform = `translateY(${parallax}px)`;
      }
    };

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    handleResize();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        zIndex: 1,
        background: "none",
      }}
    >
      {/* Background Ocean Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ocean-200/20 to-ocean-300/30" />

      {/* Animated Waves - Back Layer */}
      <motion.svg
        className="absolute bottom-0 left-0 w-full h-1/4"
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <defs>
          <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(14, 165, 233, 0.6)" />
            <stop offset="100%" stopColor="rgba(2, 132, 199, 0.3)" />
          </linearGradient>
          <filter id="waveShadow">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Wave 1 - Back */}
        <motion.path
          d="M0,80 Q300,30 600,80 T1200,80 L1200,200 L0,200 Z"
          fill="url(#waveGradient1)"
          filter="url(#waveShadow)"
          animate={{
            d: [
              "M0,80 Q300,30 600,80 T1200,80 L1200,200 L0,200 Z",
              "M0,100 Q300,50 600,100 T1200,100 L1200,200 L0,200 Z",
              "M0,80 Q300,30 600,80 T1200,80 L1200,200 L0,200 Z",
            ],
          }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />

        {/* Wave 2 - Front */}
        <motion.path
          d="M0,120 Q300,70 600,120 T1200,120 L1200,200 L0,200 Z"
          fill="rgba(3, 105, 161, 0.4)"
          filter="url(#waveShadow)"
          animate={{
            d: [
              "M0,120 Q300,70 600,120 T1200,120 L1200,200 L0,200 Z",
              "M0,100 Q300,60 600,100 T1200,100 L1200,200 L0,200 Z",
              "M0,120 Q300,70 600,120 T1200,120 L1200,200 L0,200 Z",
            ],
          }}
          transition={{
            duration: 3.5,
            ease: "easeInOut",
            repeat: Infinity,
            delay: 0.5,
          }}
        />
      </motion.svg>

      {/* Surfer Character */}
      <motion.div
        className="absolute bottom-32 left-10"
        animate={{
          x: windowWidth ? [0, windowWidth * 0.8] : [0, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <motion.div
          animate={{
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-6xl drop-shadow-lg filter"
        >
          🏄
        </motion.div>

        {/* Surfboard */}
        <motion.div
          className="absolute -bottom-8 left-2 text-5xl"
          animate={{
            rotateZ: [0, 2, -2, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          🏝️
        </motion.div>
      </motion.div>

      {/* Floating Particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-ocean-400 opacity-30"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}

      {/* Light Rays */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`ray-${i}`}
            className="absolute bg-gradient-to-b from-white/20 to-transparent"
            style={{
              width: "200px",
              height: "300px",
              left: `${30 + i * 25}%`,
              top: "0%",
              pointerEvents: "none",
            }}
            animate={{
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </div>
  );
}
