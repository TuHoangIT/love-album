import { memo, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Home, MessageCircle, Calendar, Target, Heart, Book,
  Trophy, AlarmClock, Smile, ListTodo, Grid3x3, Dices,
  Music2, BarChart3, Zap, Settings as SettingsIcon
} from 'lucide-react';

export const BottomNav = memo(({ page, setPage, currentTheme, setTheme, themes }) => {
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "questions", label: "Questions", icon: MessageCircle }, // ✅ FIXED
    { id: "dates", label: "Dates", icon: Calendar },
    { id: "bucket", label: "Bucket", icon: Target },
    { id: "love-lang", label: "Love", icon: Heart },
    { id: "notes", label: "Notes", icon: Book },
    { id: "milestones", label: "Milestones", icon: Trophy },
    { id: "calendar", label: "Calendar", icon: AlarmClock },
    { id: "mood", label: "Mood", icon: Smile },
    { id: "todo", label: "To-do", icon: ListTodo },
    { id: "gallery", label: "Album", icon: Grid3x3 }, // ✅ FIXED Grid3X3 → Grid3x3
    { id: "games", label: "Games", icon: Dices }, // ✅ FIXED Dice5 → Dices
    { id: "music", label: "Music", icon: Music2 },
    { id: "stats", label: "Stats", icon: BarChart3 },
    { id: "challenges", label: "Challenges", icon: Zap },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ];

  // Convert themes object to array
  const themesArray = Object.values(themes);

  // ✅ Optimize: Cache callback để tránh re-render
  const handlePageChange = useCallback((pageId) => {
    setPage(pageId);
  }, [setPage]);

  const handleThemeChange = useCallback((theme) => {
    setTheme(theme);
  }, [setTheme]);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-5 pt-3">
      <motion.div
        className="max-w-7xl mx-auto bg-gradient-to-r from-black/30 via-black/25 to-black/30 backdrop-blur-3xl border border-white/20 rounded-[28px] px-3 py-2.5 shadow-2xl"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "tween", duration: 0.4, ease: "easeOut" }} // ✅ Tween thay vì spring = mượt hơn
      >
        <div className="flex items-center justify-between gap-2">
          {/* Navigation Items */}
          <div className="flex-1 flex gap-1 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handlePageChange(item.id)} // ✅ Use cached callback
                  className={`px-3 py-2 rounded-2xl flex flex-col items-center gap-0.5 text-[9px] sm:text-xs font-medium min-w-[60px] transition-all ${
                    active 
                      ? `bg-gradient-to-br ${currentTheme.cardBg} text-white shadow-lg border border-white/20` 
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  // ✅ Tối ưu animation - chỉ active mới animate
                  animate={active ? { 
                    y: [0, -3, 0],
                  } : {}}
                  transition={active ? { 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut" // ✅ Thêm easing
                  } : { duration: 0.2 }}
                  // ✅ Force GPU acceleration
                  style={{ 
                    transform: 'translateZ(0)',
                    willChange: active ? 'transform' : 'auto'
                  }}
                >
                  <Icon size={16} strokeWidth={2} /> {/* ✅ Thêm strokeWidth */}
                  <span className="text-[8px] sm:text-[10px]">{item.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Theme Selector */}
          <div className="hidden lg:flex items-center gap-2 ml-3 pl-3 border-l border-white/20">
            <div className="flex gap-1.5">
              {themesArray.map((t) => (
                <motion.button
                  key={t.id}
                  onClick={() => handleThemeChange(t)} // ✅ Use cached callback
                  className={`w-5 h-5 rounded-full border-2 transition-all ${
                    t.id === currentTheme.id 
                      ? "border-white scale-110 shadow-lg" 
                      : "border-white/40 opacity-60 hover:opacity-100"
                  }`}
                  style={{
                    background: t.id === "romantic"
                      ? "linear-gradient(135deg,#ff6b9d,#c44569)"
                      : t.id === "sunset"
                      ? "linear-gradient(135deg,#ff9a8b,#ff6a88)"
                      : t.id === "lavender"
                      ? "linear-gradient(135deg,#b18cfe,#8b5cf6)"
                      : "linear-gradient(135deg,#ff758c,#ff7eb3)",
                    transform: 'translateZ(0)' // ✅ GPU acceleration
                  }}
                  whileHover={{ scale: 1.2, rotate: 180 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "tween", duration: 0.2 }} // ✅ Tween mượt hơn
                  title={t.name}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </nav>
  );
});

BottomNav.displayName = 'BottomNav';
