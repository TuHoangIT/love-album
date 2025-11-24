// src/components/shared/Confetti.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const Confetti = ({ show, onComplete }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (show) {
      const newParticles = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        rotation: Math.random() * 360,
        color: ['#ff6b9d', '#c44569', '#ff9a8b', '#b18cfe', '#8b5cf6'][Math.floor(Math.random() * 5)],
        size: 8 + Math.random() * 12,
      }));
      setParticles(newParticles);

      const timer = setTimeout(() => {
        setParticles([]);
        if (onComplete) onComplete();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  if (!show || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: particle.x,
            top: -20,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '0%',
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: window.innerHeight + 20,
            opacity: [1, 1, 0],
            rotate: particle.rotation,
            x: Math.sin(particle.id) * 100,
          }}
          transition={{
            duration: 2 + Math.random(),
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
};
