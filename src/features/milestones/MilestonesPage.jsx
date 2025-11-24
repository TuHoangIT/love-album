// src/features/milestones/MilestonesPage.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Lock, Unlock, Plus, Trash2 } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const MilestonesPage = ({ milestones, setMilestones, daysTogether, theme }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newEmoji, setNewEmoji] = useState('🎉');
  const [newDate, setNewDate] = useState('');

  const addMilestone = () => {
    if (!newTitle.trim()) return;
    
    setMilestones(prev => [...prev, {
      id: Date.now(),
      title: newTitle.trim(),
      date: newDate || null,
      emoji: newEmoji,
      unlocked: !!newDate,
    }]);
    
    setNewTitle('');
    setNewEmoji('🎉');
    setNewDate('');
    setShowAddForm(false);
  };

  const deleteMilestone = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa cột mốc này?')) {
      setMilestones(prev => prev.filter(m => m.id !== id));
    }
  };

  const toggleUnlock = (id) => {
    setMilestones(prev => prev.map(m => 
      m.id === id 
        ? { ...m, unlocked: !m.unlocked, date: !m.unlocked ? new Date().toISOString().split('T')[0] : m.date }
        : m
    ));
  };

  const checkMilestone = (milestone) => {
    if (milestone.title === "100 ngày yêu" && daysTogether >= 100) {
      return true;
    }
    if (milestone.title === "1 năm bên nhau" && daysTogether >= 365) {
      return true;
    }
    return milestone.unlocked;
  };

  const emojiOptions = ['🎉', '💕', '👋', '💯', '✈️', '🎂', '💑', '🌟', '🎊', '💖', '🏆', '🎁', '🌹', '💐', '🎈'];

  return (
    <motion.div
      className="min-h-screen pt-24 pb-32 px-4 flex justify-center"
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <div className="w-full max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <motion.h2 
            className="text-2xl font-bold flex items-center gap-3"
            style={{ color: theme.textPrimary }}
          >
            <Trophy size={28} className="text-pink-300" />
            Cột mốc kỷ niệm 🏆
          </motion.h2>
          
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            icon={Plus}
            size="sm"
            theme={theme}
          >
            Thêm mốc
          </Button>
        </div>

        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Card theme={theme} hover={false}>
                <h3 className="text-base font-semibold mb-4" style={{ color: theme.textPrimary }}>
                  Thêm cột mốc mới
                </h3>
                
                <div className="space-y-3">
                  <Input
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Tên cột mốc (vd: Lần đầu du lịch cùng nhau)"
                  />

                  <div className="flex gap-3">
                    <input
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-2xl bg-white/5 border border-white/20 text-white focus:outline-none focus:border-pink-400/60"
                    />
                  </div>

                  <div>
                    <label className="text-sm mb-2 block" style={{ color: theme.textSecondary }}>
                      Chọn emoji
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {emojiOptions.map(emoji => (
                        <motion.button
                          key={emoji}
                          onClick={() => setNewEmoji(emoji)}
                          className={`text-2xl p-2 rounded-xl ${
                            newEmoji === emoji 
                              ? `bg-gradient-to-br ${theme.cardBg} border-2 border-white/30`
                              : 'bg-white/5 hover:bg-white/10'
                          }`}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          {emoji}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button onClick={addMilestone} theme={theme} className="flex-1">
                      Thêm cột mốc
                    </Button>
                    <Button 
                      onClick={() => setShowAddForm(false)}
                      variant="secondary"
                      theme={theme}
                    >
                      Hủy
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {milestones.map((milestone, idx) => {
              const isUnlocked = checkMilestone(milestone);
              return (
                <Card 
                  key={milestone.id} 
                  delay={idx} 
                  theme={theme}
                  className={isUnlocked ? "border-yellow-500/50" : "border-white/10"}
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                        isUnlocked 
                          ? `bg-gradient-to-br ${theme.accent} bg-opacity-20 border-2 border-yellow-400`
                          : "bg-white/5 border-2 border-white/20"
                      }`}
                      animate={isUnlocked ? {
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {milestone.emoji}
                    </motion.div>

                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1" style={{ color: theme.textPrimary }}>
                        {milestone.title}
                      </h3>
                      {milestone.date && (
                        <p className="text-sm" style={{ color: theme.textSecondary }}>
                          {new Date(milestone.date).toLocaleDateString('vi-VN')}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <motion.button
                        onClick={() => toggleUnlock(milestone.id)}
                        className="p-2"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {isUnlocked ? (
                          <Unlock size={24} className="text-yellow-400" />
                        ) : (
                          <Lock size={24} className="text-white/30" />
                        )}
                      </motion.button>

                      <motion.button
                        onClick={() => deleteMilestone(milestone.id)}
                        className="p-2 text-white/60 hover:text-red-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Trash2 size={20} />
                      </motion.button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
