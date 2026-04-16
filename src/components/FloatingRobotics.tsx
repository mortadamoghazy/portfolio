"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Custom lightweight SVG drawing of a Drone
const DroneSVG = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1">
    <circle cx="12" cy="12" r="3" />
    <path d="M9.5 9.5L4 4" />
    <path d="M14.5 9.5L20 4" />
    <path d="M9.5 14.5L4 20" />
    <path d="M14.5 14.5L20 20" />
    <circle cx="4" cy="4" r="2" />
    <circle cx="20" cy="4" r="2" />
    <circle cx="4" cy="20" r="2" />
    <circle cx="20" cy="20" r="2" />
  </svg>
);

// Custom lightweight SVG of a CPU/Robot chip
const CpuSVG = () => (
  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" />
    <line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" />
    <line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" />
    <line x1="20" y1="14" x2="23" y2="14" />
    <line x1="1" y1="9" x2="4" y2="9" />
    <line x1="1" y1="14" x2="4" y2="14" />
  </svg>
);

export default function FloatingRobotics() {
  const [elements, setElements] = useState<any[]>([]);

  useEffect(() => {
    // Generate random starting positions
    const items = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: Math.random() * 0.5 + 0.5,
      delay: Math.random() * 10,
      duration: Math.random() * 20 + 20,
      isDrone: i % 2 === 0
    }));
    setElements(items);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: -1, overflow: 'hidden' }}>
      {elements.map((el) => (
        <motion.div
          key={el.id}
          style={{ position: 'absolute', top: `${el.y}vh`, left: `${el.x}vw` }}
          animate={{
            y: [0, -100, 100, 0],
            x: [0, 50, -50, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div style={{ transform: `scale(${el.scale})` }}>
            {el.isDrone ? <DroneSVG /> : <CpuSVG />}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
