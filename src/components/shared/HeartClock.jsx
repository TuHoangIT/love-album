import React, { useState, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, Clock } from 'lucide-react';

export const HeartClock = memo(({ theme, herName }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = currentTime.getHours();
  const minutes = currentTime.getMinutes();
  const seconds = currentTime.getSeconds();
  const day = currentTime.getDate();
  const month = currentTime.getMonth() + 1;
  const year = currentTime.getFullYear();
  const dayName = currentTime.toLocaleDateString('vi-VN', { weekday: 'long' });

  const formatNumber = (num) => num.toString().padStart(2, '0');

  return (
    <motion.div
      className="fixed top-4 left-4 z-40"
      initial={{ opacity: 0, x: -20, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 20,
        delay: 0.3,
      }}
    >
      <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl max-w-[280px]">
        {/* Heart Icon Header - Smaller */}
        <div className="flex items-center justify-center mb-3">
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Heart 
              size={28} 
              className="text-pink-400" 
              fill="currentColor"
              style={{
                filter: `drop-shadow(0 0 8px ${theme?.glow || 'rgba(255, 107, 157, 0.6)'})`,
              }}
            />
          </motion.div>
        </div>

        {/* Digital Clock - Compact */}
        <div className="text-center mb-3">
          <motion.div 
            className="flex items-center justify-center gap-0.5 mb-1"
            style={{ color: theme?.textPrimary || '#ffe5f0' }}
          >
            <motion.span 
              className="text-3xl font-bold tabular-nums"
              key={hours}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {formatNumber(hours)}
            </motion.span>
            <motion.span 
              className="text-3xl font-bold"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              :
            </motion.span>
            <motion.span 
              className="text-3xl font-bold tabular-nums"
              key={minutes}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {formatNumber(minutes)}
            </motion.span>
            <motion.span 
              className="text-3xl font-bold"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
            >
              :
            </motion.span>
            <motion.span 
              className="text-3xl font-bold tabular-nums"
              key={seconds}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {formatNumber(seconds)}
            </motion.span>
          </motion.div>

          {/* Time Period - Smaller */}
          <p 
            className="text-xs font-medium"
            style={{ color: theme?.textSecondary || '#ffc2d9' }}
          >
            {hours >= 12 ? 'Chiều' : 'Sáng'} {hours > 12 ? hours - 12 : hours} giờ
          </p>
        </div>

        {/* Date Section - Compact */}
        <div className="border-t border-white/10 pt-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs">
            <Calendar size={12} className="text-pink-300" />
            <span style={{ color: theme?.textPrimary || '#ffe5f0' }} className="font-semibold capitalize">
              {dayName}
            </span>
          </div>

          <div className="text-center">
            <motion.div 
              className="flex items-center justify-center gap-1.5"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span 
                className="text-xl font-bold"
                style={{ color: theme?.textPrimary || '#ffe5f0' }}
              >
                {formatNumber(day)}
              </span>
              <span 
                className="text-sm font-semibold"
                style={{ color: theme?.textSecondary || '#ffc2d9' }}
              >
                /
              </span>
              <span 
                className="text-xl font-bold"
                style={{ color: theme?.textPrimary || '#ffe5f0' }}
              >
                {formatNumber(month)}
              </span>
              <span 
                className="text-sm font-semibold"
                style={{ color: theme?.textSecondary || '#ffc2d9' }}
              >
                /
              </span>
              <span 
                className="text-lg font-bold"
                style={{ color: theme?.textPrimary || '#ffe5f0' }}
              >
                {year}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Decorative Hearts - Smaller */}
        <div className="flex justify-center gap-1.5 mt-3 pt-3 border-t border-white/10">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -5, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <Heart 
                size={8} 
                className="text-pink-300" 
                fill="currentColor"
              />
            </motion.div>
          ))}
        </div>

        {/* Sweet Message - Smaller */}
        <motion.p 
          className="text-center text-[10px] mt-2 italic"
          style={{ color: theme?.textSecondary || '#ffc2d9' }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Mỗi giây đều là kỷ niệm 💕
        </motion.p>
      </div>
    </motion.div>
  );
});

HeartClock.displayName = 'HeartClock';
