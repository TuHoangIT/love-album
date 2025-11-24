import React from 'react';
import { motion } from 'framer-motion';
import { cardVariants } from '../../constants/animations';

export const Card = ({ 
  children, 
  className = "", 
  delay = 0, 
  hover = true,
  theme 
}) => {
  return (
    <motion.div
      className={`bg-gradient-to-br ${theme?.cardBg || 'from-white/12 to-white/5'} 
        backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 ${className}`}
      custom={delay}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={hover ? "hover" : undefined}
      whileTap={hover ? "tap" : undefined}
    >
      {children}
    </motion.div>
  );
};

export const GlowCard = ({ children, className = "", theme }) => {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="absolute inset-0 rounded-3xl blur-2xl opacity-20"
        style={{
          background: `radial-gradient(circle at 30% 50%, ${theme?.glow || 'rgba(255, 107, 157, 0.35)'}, transparent 70%)`
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div className="relative">
        {children}
      </div>
    </div>
  );
};
