import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlarmClock, Plus, Bell } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const CalendarPage = ({ events, setEvents, theme }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [type, setType] = useState('date');

  const addEvent = () => {
    if (!title.trim() || !date) return;
    setEvents(prev => [...prev, {
      id: Date.now(),
      title: title.trim(),
      date,
      type,
      reminder: true,
    }]);
    setTitle('');
    setDate('');
  };

  const upcomingEvents = events
    .filter(e => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date));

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
          <AlarmClock size={28} className="text-pink-300" />
          Lịch & Sự kiện 📅
        </motion.h2>

        <Card theme={theme} hover={false}>
          <h3 className="text-base font-semibold mb-4" style={{ color: theme.textPrimary }}>
            Thêm sự kiện mới
          </h3>
          
          <div className="space-y-3">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tên sự kiện..."
            />

            <div className="flex gap-3">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="flex-1 px-4 py-3 rounded-2xl bg-white/5 border border-white/20 text-white focus:outline-none focus:border-pink-400/60"
              />
              
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="px-4 py-3 rounded-2xl bg-white/5 border border-white/20 text-white focus:outline-none"
              >
                <option value="date">Date</option>
                <option value="birthday">Sinh nhật</option>
                <option value="anniversary">Kỷ niệm</option>
                <option value="other">Khác</option>
              </select>

              <Button onClick={addEvent} icon={Plus} theme={theme} />
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold" style={{ color: theme.textPrimary }}>
            Sự kiện sắp tới
          </h3>
          {upcomingEvents.map((event, idx) => {
            const daysUntil = Math.ceil(
              (new Date(event.date) - new Date()) / (1000 * 60 * 60 * 24)
            );
            
            return (
              <Card key={event.id} delay={idx} theme={theme}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      event.type === 'birthday' ? 'bg-pink-500/20' :
                      event.type === 'anniversary' ? 'bg-purple-500/20' :
                      'bg-blue-500/20'
                    }`}>
                      <span className="text-2xl">
                        {event.type === 'birthday' ? '🎂' :
                         event.type === 'anniversary' ? '💕' : '📅'}
                      </span>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold" style={{ color: theme.textPrimary }}>
                        {event.title}
                      </h4>
                      <p className="text-xs" style={{ color: theme.textSecondary }}>
                        {new Date(event.date).toLocaleDateString('vi-VN')} • Còn {daysUntil} ngày
                      </p>
                    </div>
                  </div>

                  {event.reminder && (
                    <Bell size={18} className="text-yellow-300" />
                  )}
                </div>
              </Card>
            );
          })}
          
          {upcomingEvents.length === 0 && (
            <p className="text-center text-sm py-8" style={{ color: theme.textSecondary }}>
              Chưa có sự kiện nào 📅
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
