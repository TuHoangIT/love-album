import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Plus, Check, Trash2 } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const BucketListPage = ({ bucketList, setBucketList, theme }) => {
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("travel");
  const [priority, setPriority] = useState("medium");

  const addItem = () => {
    if (!input.trim()) return;
    setBucketList(prev => [...prev, {
      id: Date.now(),
      title: input.trim(),
      category,
      priority,
      completed: false,
      completedDate: null,
    }]);
    setInput("");
  };

  const toggleComplete = (id) => {
    setBucketList(prev => prev.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed, completedDate: !item.completed ? new Date().toLocaleDateString('vi-VN') : null }
        : item
    ));
  };

  const deleteItem = (id) => {
    setBucketList(prev => prev.filter(item => item.id !== id));
  };

  const completed = bucketList.filter(item => item.completed).length;
  const total = bucketList.length || 1;
  const progress = Math.round((completed / total) * 100);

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
          <Target size={28} className="text-pink-300" />
          Bucket List 🎯
        </motion.h2>

        <Card theme={theme} hover={false}>
          <h3 className="text-base font-semibold mb-4" style={{ color: theme.textPrimary }}>
            Thêm mục tiêu mới
          </h3>
          
          <div className="space-y-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem()}
              placeholder="Điều tụi mình muốn làm cùng nhau..."
            />

            <div className="flex gap-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex-1 px-4 py-2 rounded-2xl bg-white/5 border border-white/20 text-white text-sm focus:outline-none focus:border-pink-400/60"
              >
                <option value="travel">Du lịch</option>
                <option value="skill">Kỹ năng</option>
                <option value="memory">Kỷ niệm</option>
                <option value="experience">Trải nghiệm</option>
              </select>

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="flex-1 px-4 py-2 rounded-2xl bg-white/5 border border-white/20 text-white text-sm focus:outline-none focus:border-pink-400/60"
              >
                <option value="low">Thấp</option>
                <option value="medium">Trung bình</option>
                <option value="high">Cao</option>
              </select>

              <Button onClick={addItem} icon={Plus} theme={theme} />
            </div>
          </div>
        </Card>

        <Card theme={theme} hover={false}>
          <div className="flex items-center justify-between text-sm mb-3" style={{ color: theme.textSecondary }}>
            <span>Tiến độ: <span className="font-bold" style={{ color: theme.textPrimary }}>{completed}/{total}</span></span>
            <span className="font-semibold text-pink-200">{progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
            <motion.div
              className={`h-full bg-gradient-to-r ${theme.accent}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </Card>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {bucketList.map((item, idx) => (
              <motion.div
                key={item.id}
                className={`rounded-2xl border p-5 ${
                  item.completed
                    ? "bg-gradient-to-br from-green-500/10 to-emerald-500/5 border-green-500/30"
                    : `bg-gradient-to-br ${theme.cardBg} border-white/15`
                }`}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{
                  opacity: 0,
                  x: -50,
                  scale: 0.9,
                  transition: { duration: 0.3 },
                }}
                layout
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <motion.button
                        onClick={() => toggleComplete(item.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          item.completed ? "bg-green-500 border-green-500" : "border-white/40"
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {item.completed && <Check size={14} className="text-white" />}
                      </motion.button>
                      <h3 className={`text-base font-semibold ${item.completed ? "text-white/60 line-through" : ""}`}
                        style={!item.completed ? { color: theme.textPrimary } : {}}>
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex gap-2 ml-8">
                      <span className={`text-xs px-2 py-0.5 bg-gradient-to-r ${theme.accent} bg-opacity-20 rounded-full`}
                        style={{ color: theme.textSecondary }}>
                        {item.category}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        item.priority === "high" ? "bg-red-500/20 text-red-200" :
                        item.priority === "medium" ? "bg-yellow-500/20 text-yellow-200" :
                        "bg-blue-500/20 text-blue-200"
                      }`}>
                        {item.priority}
                      </span>
                      {item.completed && item.completedDate && (
                        <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-200 rounded-full">
                          ✓ {item.completedDate}
                        </span>
                      )}
                    </div>
                  </div>

                  <motion.button
                    onClick={() => deleteItem(item.id)}
                    className="text-white/60 hover:text-red-300 p-2"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 size={16} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
