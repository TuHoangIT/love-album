import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Heart, Calendar, CheckCircle2, Smile, ImageIcon } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';

export const StatsPage = ({ 
  photos, 
  dateIdeas, 
  todos, 
  moods, 
  bucketList,
  daysTogether,
  theme 
}) => {
  const stats = [
    {
      icon: ImageIcon,
      label: 'Tổng số ảnh',
      value: photos.length,
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Calendar,
      label: 'Date đã đi',
      value: dateIdeas.filter(d => d.done).length,
      total: dateIdeas.length,
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: CheckCircle2,
      label: 'Mục tiêu hoàn thành',
      value: todos.filter(t => t.done).length,
      total: todos.length,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Smile,
      label: 'Ngày vui vẻ',
      value: moods.filter(m => m.mood.label === 'Vui vẻ').length,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Heart,
      label: 'Bucket list hoàn thành',
      value: bucketList.filter(b => b.completed).length,
      total: bucketList.length,
      color: 'from-red-500 to-pink-500',
    },
  ];

  const moodDistribution = moods.reduce((acc, mood) => {
    acc[mood.mood.label] = (acc[mood.mood.label] || 0) + 1;
    return acc;
  }, {});

  return (
    <motion.div
      className="min-h-screen pt-24 pb-32 px-4 flex justify-center"
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <div className="w-full max-w-5xl space-y-6">
        <motion.h2 
          className="text-2xl font-bold flex items-center gap-3"
          style={{ color: theme.textPrimary }}
        >
          <BarChart3 size={28} className="text-pink-300" />
          Thống kê mối quan hệ 📊
        </motion.h2>

        <Card theme={theme} className="text-center" hover={false}>
          <h3 className="text-lg font-semibold mb-2" style={{ color: theme.textPrimary }}>
            Tổng thời gian bên nhau
          </h3>
          <motion.p 
            className="text-5xl font-bold mb-2"
            style={{ color: theme.textPrimary }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {daysTogether}
          </motion.p>
          <p className="text-sm" style={{ color: theme.textSecondary }}>
            ngày yêu thương 💕
          </p>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            const percentage = stat.total ? Math.round((stat.value / stat.total) * 100) : 100;
            
            return (
              <Card key={idx} delay={idx} theme={theme}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} bg-opacity-20 flex items-center justify-center`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs" style={{ color: theme.textSecondary }}>
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold" style={{ color: theme.textPrimary }}>
                      {stat.value}
                      {stat.total && <span className="text-base text-white/60">/{stat.total}</span>}
                    </p>
                  </div>
                </div>
                
                {stat.total && (
                  <div className="mt-3">
                    <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${stat.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                      />
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {Object.keys(moodDistribution).length > 0 && (
          <Card theme={theme} hover={false}>
            <h3 className="text-lg font-semibold mb-4" style={{ color: theme.textPrimary }}>
              Phân bố tâm trạng
            </h3>
            <div className="space-y-3">
              {Object.entries(moodDistribution)
                .sort((a, b) => b[1] - a[1])
                .map(([mood, count], idx) => {
                  const total = moods.length;
                  const percentage = Math.round((count / total) * 100);
                  
                  return (
                    <motion.div
                      key={mood}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm" style={{ color: theme.textPrimary }}>
                          {mood}
                        </span>
                        <span className="text-xs" style={{ color: theme.textSecondary }}>
                          {count} lần ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${theme.accent}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.5, delay: idx * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </Card>
        )}
      </div>
    </motion.div>
  );
};
