import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smile } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Input';

export const MoodTrackerPage = ({ moods, setMoods, moodOptions, theme, herName }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState("");

  const saveMood = () => {
    if (!selectedMood) return;
    const newMood = {
      id: Date.now(),
      mood: selectedMood,
      note: note.trim(),
      date: new Date().toLocaleDateString("vi-VN"),
      time: new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMoods((prev) => [newMood, ...prev]);
    setSelectedMood(null);
    setNote("");
  };

  return (
    <motion.div
      className="min-h-screen pt-24 pb-32 px-4 flex justify-center"
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <div className="w-full max-w-4xl space-y-6">
        <motion.h2 
          className="text-2xl font-bold flex items-center gap-3"
          style={{ color: theme.textPrimary }}
        >
          <Smile size={28} className="text-pink-300" />
          Nhật ký tâm trạng 💭
        </motion.h2>

        <Card theme={theme} hover={false}>
          <h3 className="text-base font-semibold mb-4" style={{ color: theme.textPrimary }}>
            Hôm nay {herName} cảm thấy thế nào? 💖
          </h3>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-5">
            {moodOptions.map((mood, idx) => (
              <motion.button
                key={mood.label}
                onClick={() => setSelectedMood(mood)}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  selectedMood?.label === mood.label
                    ? `bg-gradient-to-br ${mood.color} border-white shadow-lg scale-105`
                    : "bg-white/5 border-white/20 hover:border-white/40"
                }`}
                custom={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="text-3xl mb-1"
                  animate={
                    selectedMood?.label === mood.label
                      ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
                      : {}
                  }
                  transition={{ duration: 0.5 }}
                >
                  {mood.emoji}
                </motion.div>
                <div className="text-[10px] text-white/80">{mood.label}</div>
              </motion.button>
            ))}
          </div>

          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Viết vài dòng về cảm xúc hôm nay..."
            rows={3}
          />

          <Button
            onClick={saveMood}
            disabled={!selectedMood}
            theme={theme}
            className="w-full mt-4"
          >
            Lưu tâm trạng 💖
          </Button>
        </Card>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold" style={{ color: theme.textPrimary }}>
            Lịch sử tâm trạng
          </h3>
          <AnimatePresence mode="popLayout">
            {moods.length === 0 ? (
              <motion.p
                className="text-sm text-center py-8"
                style={{ color: theme.textSecondary }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Chưa có tâm trạng nào được ghi lại 💭
              </motion.p>
            ) : (
              moods.map((mood, idx) => (
                <Card key={mood.id} delay={idx} theme={theme}>
                  <div className="flex items-start gap-4">
                    <motion.div
                      className="text-4xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      {mood.mood.emoji}
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-xs mb-1" style={{ color: theme.textSecondary }}>
                        <span>{mood.date}</span>
                        <span>•</span>
                        <span>{mood.time}</span>
                        <motion.span
                          className={`px-2 py-0.5 rounded-full bg-gradient-to-r ${mood.mood.color} text-white font-medium`}
                          whileHover={{ scale: 1.05 }}
                        >
                          {mood.mood.label}
                        </motion.span>
                      </div>
                      {mood.note && (
                        <p className="text-sm" style={{ color: theme.textPrimary }}>
                          {mood.note}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
