import React, { memo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Calendar, MapPin, Gift, Camera } from 'lucide-react';
import { pageVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';

export const HomePage = memo(({ theme, herName, daysTogether, monthsTogether, yearsTogether, daysToBirthday }) => {
  
  // ✅ Danh sách quotes ngẫu nhiên
  const quotes = [
    "Chỉ cần là em bé, tất cả đều trở nên đặc biệt.",
    "Yêu em là điều tuyệt vời nhất anh từng làm.",
    "Em là ánh sáng cuộc đời anh.",
    "Mỗi ngày bên em đều là một món quà.",
    "Em là lý do anh mỉm cười mỗi sáng.",
    "Anh yêu em hơn cả những gì ngôn từ có thể diễn tả.",
    "Em là home của anh, nơi anh luôn muốn trở về.",
    "Với anh, em là duy nhất và không thể thay thế.",
    "Cảm ơn em đã đến bên anh và làm cuộc đời này ý nghĩa hơn.",
    "Được yêu em là điều may mắn nhất đời anh.",
  ];

  // ✅ State cho quote hiện tại
  const [currentQuote, setCurrentQuote] = useState("");
  const [quoteKey, setQuoteKey] = useState(0);

  // ✅ Hàm random quote
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  };

  // ✅ Load random quote lần đầu
  useEffect(() => {
    setCurrentQuote(getRandomQuote());
  }, []);

  // ✅ Auto đổi quote mỗi 8 giây
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote(getRandomQuote());
      setQuoteKey(prev => prev + 1);
    }, 8000); // 8 giây

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="min-h-screen pt-24 pb-20 px-4"
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="relative mb-12 text-center">
          {/* Background Glow - TỐI ƯU */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-30"
            style={{
              background: `radial-gradient(circle, ${theme.glow}, transparent)`,
              transform: 'translateZ(0)', // GPU acceleration
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Main Heart */}
          <motion.div
            className="relative z-10 flex justify-center items-center mb-8"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
          >
            <div className="relative">
              {/* Pulsing Rings */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border-2 border-pink-400/30"
                  style={{
                    width: 160 + i * 40,
                    height: 160 + i * 40,
                    left: `calc(50% - ${(160 + i * 40) / 2}px)`,
                    top: `calc(50% - ${(160 + i * 40) / 2}px)`,
                    transform: 'translateZ(0)', // GPU
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                />
              ))}

              {/* Heart Icon */}
              <motion.div
                className={`relative w-40 h-40 rounded-full bg-gradient-to-br ${theme.accent} flex items-center justify-center shadow-2xl`}
                style={{ transform: 'translateZ(0)' }} // GPU
                animate={{
                  boxShadow: [
                    `0 0 40px ${theme.glow}`,
                    `0 0 80px ${theme.glow}`,
                    `0 0 40px ${theme.glow}`,
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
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
                  <Heart size={80} className="text-white" fill="currentColor" />
                </motion.div>
              </motion.div>

              {/* Floating Mini Hearts - TỐI ƯU */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${50 + Math.cos((i * Math.PI * 2) / 6) * 120}px`,
                    top: `${50 + Math.sin((i * Math.PI * 2) / 6) * 120}px`,
                    transform: 'translateZ(0)', // GPU
                  }}
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 360],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                >
                  <Heart size={16} className="text-pink-300" fill="currentColor" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
              style={{ color: theme.textPrimary }}
            >
              <Sparkles className="inline-block mr-3 mb-2" size={48} />
              Album Nhỏ Dành Tặng Em
              <Sparkles className="inline-block ml-3 mb-2" size={48} />
            </h1>

            <h2
              className="text-3xl md:text-4xl font-semibold mb-6"
              style={{ color: theme.textPrimary }}
            >
              {herName} 
            </h2>

            <div className="max-w-2xl mx-auto space-y-3">
              {/* ✅ QUOTE NGẪU NHIÊN VỚI ANIMATION MƯỢT */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={quoteKey}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ 
                    duration: 0.5,
                    ease: "easeInOut"
                  }}
                  className="text-xl italic" 
                  style={{ 
                    color: theme.textSecondary,
                    minHeight: '2.5rem' // Tránh layout shift
                  }}
                >
                  "{currentQuote}"
                </motion.p>
              </AnimatePresence>
              
              <div className="flex items-center justify-center gap-4 text-lg font-semibold">
                <Heart size={24} className="text-pink-400" fill="currentColor" />
                <span style={{ color: theme.textPrimary }}>
                  {daysTogether} ngày yêu thương
                </span>
                <Heart size={24} className="text-pink-400" fill="currentColor" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid - TỐI ƯU */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          {/* Card 1: Days Together */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ type: "tween", duration: 0.2 }} // Tween mượt hơn
          >
            <Card theme={theme} className="text-center h-full">
              <div className="text-5xl mb-3">⏰</div>
              <h3 className="text-4xl font-bold mb-2" style={{ color: theme.textPrimary }}>
                {daysTogether}
              </h3>
              <p className="text-sm font-semibold mb-1" style={{ color: theme.textSecondary }}>
                Ngày bên nhau
              </p>
              <p className="text-xs opacity-75" style={{ color: theme.textSecondary }}>
                {yearsTogether} năm {monthsTogether % 12} tháng
              </p>
            </Card>
          </motion.div>

          {/* Card 2: Birthday Countdown */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            <Card theme={theme} className="text-center h-full">
              <div className="text-5xl mb-3">🎂</div>
              <h3 className="text-4xl font-bold mb-2" style={{ color: theme.textPrimary }}>
                {daysToBirthday}
              </h3>
              <p className="text-sm font-semibold mb-1" style={{ color: theme.textSecondary }}>
                Ngày đến sinh nhật {herName}
              </p>
              <p className="text-xs opacity-75" style={{ color: theme.textSecondary }}>
                Đang đếm ngược...
              </p>
            </Card>
          </motion.div>

          {/* Card 3: Special Name */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            <Card theme={theme} className="text-center h-full">
              <div className="text-5xl mb-3">😊</div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: theme.textPrimary }}>
                Em bé
              </h3>
              <p className="text-sm font-semibold" style={{ color: theme.textSecondary }}>
                Tên đặc biệt
              </p>
              <p className="text-xs opacity-75 mt-1" style={{ color: theme.textSecondary }}>
                Chỉ dành cho em.
              </p>
            </Card>
          </motion.div>

          {/* Card 4: Mood */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            <Card theme={theme} className="text-center h-full">
              <div className="text-5xl mb-3">💖</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: theme.textPrimary }}>
                Bình yên + Hạnh phúc
              </h3>
              <p className="text-sm font-semibold" style={{ color: theme.textSecondary }}>
                Cảm giác khi có em
              </p>
              <p className="text-xs opacity-75 mt-1" style={{ color: theme.textSecondary }}>
                Em là nơi muốn về.
              </p>
            </Card>
          </motion.div>
        </motion.div>

        {/* Quick Access - TỐI ƯU */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          {[
            { icon: Camera, label: "Album", color: "from-blue-500 to-cyan-500" },
            { icon: Calendar, label: "Lịch hẹn", color: "from-purple-500 to-pink-500" },
            { icon: MapPin, label: "Địa điểm", color: "from-green-500 to-emerald-500" },
            { icon: Gift, label: "Kỷ niệm", color: "from-orange-500 to-red-500" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                className={`p-6 rounded-3xl bg-gradient-to-br ${item.color} cursor-pointer`}
                style={{ transform: 'translateZ(0)' }} // GPU
                whileHover={{ scale: 1.05, rotate: 3 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "tween", duration: 0.2 }}
              >
                <Icon size={32} className="text-white mb-2 mx-auto" />
                <p className="text-white text-sm font-semibold text-center">{item.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.div>
  );
});

HomePage.displayName = 'HomePage';
