import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export const LoadingSpinner = ({ theme }) => {
  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme?.bg || 'from-[#1a0820] via-[#4a1942] to-[#2d0a1f]'} flex items-center justify-center`}>
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Heart size={64} className="text-pink-400" fill="currentColor" />
        </motion.div>
        
        <motion.p
          className="text-lg font-semibold text-white/80"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          Đang tải kỷ niệm của tụi mình...
        </motion.p>
        
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full bg-pink-400"
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
