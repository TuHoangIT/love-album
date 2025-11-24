// src/components/shared/QuickActions.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Camera, Music, Heart, Calendar, ListTodo } from 'lucide-react';

export const QuickActions = ({ setPage, theme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { id: 'gallery', icon: Camera, label: 'Thêm ảnh', color: 'from-blue-500 to-cyan-500' },
    { id: 'music', icon: Music, label: 'Thêm nhạc', color: 'from-purple-500 to-pink-500' },
    { id: 'todo', icon: ListTodo, label: 'Thêm việc', color: 'from-green-500 to-emerald-500' },
    { id: 'calendar', icon: Calendar, label: 'Thêm sự kiện', color: 'from-orange-500 to-red-500' },
    { id: 'mood', icon: Heart, label: 'Ghi tâm trạng', color: 'from-pink-500 to-rose-500' },
  ];

  const handleAction = (pageId) => {
    setPage(pageId);
    setIsOpen(false);
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r ${theme.accent} shadow-2xl flex items-center justify-center`}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        animate={isOpen ? { rotate: 45 } : { rotate: 0 }}
      >
        <Plus size={28} className="text-white" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              className="fixed bottom-40 right-6 z-50 space-y-3"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
            >
              {actions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={action.id}
                    onClick={() => handleAction(action.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r ${action.color} text-white shadow-lg whitespace-nowrap`}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={20} />
                    <span className="text-sm font-semibold">{action.label}</span>
                  </motion.button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
