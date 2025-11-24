import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ImageIcon, Star, MapPin, Calendar } from 'lucide-react';

export const StatsBadge = memo(({ totalPhotos, favoriteCount, locationCount, daysToBirthday, herName }) => (
  <motion.div
    className="fixed top-4 right-4 z-40 max-w-[280px]"
    initial={{ opacity: 0, x: 20, scale: 0.9 }}
    animate={{ opacity: 1, x: 0, scale: 1 }}
    transition={{
      type: "spring",
      stiffness: 200,
      damping: 20,
      delay: 0.5,
    }}
    whileHover={{ scale: 1.03, x: -5 }}
  >
    <motion.div
      className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-3 text-white shadow-2xl"
      animate={{
        boxShadow: [
          "0 10px 30px -5px rgba(255, 107, 157, 0.3)",
          "0 15px 40px -8px rgba(255, 117, 140, 0.4)",
          "0 10px 30px -5px rgba(255, 107, 157, 0.3)",
        ],
      }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <div className="flex items-center gap-2 mb-2.5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="text-yellow-300" size={16} />
        </motion.div>
        <span className="font-bold text-sm">Album của em</span>
      </div>
      
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-white/90">
        <motion.span 
          className="flex items-center gap-1"
          whileHover={{ scale: 1.05 }}
        >
          <ImageIcon size={11} /> {totalPhotos} ảnh
        </motion.span>
        <motion.span 
          className="flex items-center gap-1"
          whileHover={{ scale: 1.05 }}
        >
          <Star size={11} className="text-yellow-300" /> {favoriteCount} yêu thích
        </motion.span>
        <motion.span 
          className="flex items-center gap-1"
          whileHover={{ scale: 1.05 }}
        >
          <MapPin size={11} /> {locationCount} nơi đã đi
        </motion.span>
      </div>
      
      <div className="mt-2 pt-2 border-t border-white/10 flex items-center gap-1.5 text-[10px] text-pink-200">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Calendar size={11} />
        </motion.div>
        <span>
          Còn <motion.span 
            className="font-bold text-pink-100"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {daysToBirthday} ngày
          </motion.span> đến sinh nhật {herName} 🎂
        </span>
      </div>
    </motion.div>
  </motion.div>
));

StatsBadge.displayName = 'StatsBadge';
