import React, { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export const FloatingHearts = memo(({ theme }) => {
  // Reduce hearts count for better performance
  const hearts = useMemo(() => Array.from({ length: 8 }), []); // Reduced from 15 to 8

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(i) * 20, 0],
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8 + i * 0.5, // Slower animation
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
        >
          <Heart 
            size={20 + i * 3} 
            className="text-pink-300" 
            fill="currentColor"
          />
        </motion.div>
      ))}
    </div>
  );
});

FloatingHearts.displayName = 'FloatingHearts';
