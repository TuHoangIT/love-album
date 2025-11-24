import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Camera, CheckCircle2, Plus, Trash2, Upload, X } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const ChallengesPage = ({ challenges, setChallenges, theme }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newWeek, setNewWeek] = useState(1);
  const [uploadingPhotoFor, setUploadingPhotoFor] = useState(null);

  const currentWeek = Math.ceil(new Date().getDate() / 7);

  const addChallenge = () => {
    if (!newTitle.trim()) return;
    
    setChallenges(prev => [...prev, {
      id: Date.now(),
      title: newTitle.trim(),
      week: newWeek,
      completed: false,
      photo: null,
      completedDate: null,
    }]);
    
    setNewTitle('');
    setNewWeek(currentWeek);
    setShowAddForm(false);
  };

  const markCompleted = (id) => {
    setChallenges(prev => prev.map(c => 
      c.id === id 
        ? { 
            ...c, 
            completed: !c.completed,
            completedDate: !c.completed ? new Date().toLocaleDateString('vi-VN') : null,
          } 
        : c
    ));
  };

  const deleteChallenge = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa thử thách này?')) {
      setChallenges(prev => prev.filter(c => c.id !== id));
    }
  };

  const handlePhotoUpload = (challengeId, file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setChallenges(prev => prev.map(c => 
        c.id === challengeId 
          ? { ...c, photo: reader.result, completed: true, completedDate: new Date().toLocaleDateString('vi-VN') }
          : c
      ));
      setUploadingPhotoFor(null);
    };
    reader.readAsDataURL(file);
  };

  const completedCount = challenges.filter(c => c.completed).length;
  const totalCount = challenges.length || 1;
  const progress = Math.round((completedCount / totalCount) * 100);

  return (
    <motion.div
      className="min-h-screen pt-24 pb-32 px-4 flex justify-center"
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <div className="w-full max-w-4xl space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <motion.h2 
            className="text-2xl font-bold flex items-center gap-3"
            style={{ color: theme.textPrimary }}
          >
            <Zap size={28} className="text-pink-300" />
            Photo Challenges ⚡
          </motion.h2>
          
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            icon={Plus}
            theme={theme}
            size="sm"
          >
            Thêm thử thách
          </Button>
        </div>

        {/* Progress Card */}
        <Card theme={theme} className="text-center" hover={false}>
          <div className="mb-4">
            <p className="text-sm mb-2" style={{ color: theme.textSecondary }}>
              Tiến độ hoàn thành thử thách
            </p>
            <div className="flex items-center justify-center gap-3 mb-3">
              <motion.span 
                className="text-4xl font-bold"
                style={{ color: theme.textPrimary }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {completedCount}
              </motion.span>
              <span className="text-2xl" style={{ color: theme.textSecondary }}>/</span>
              <span className="text-3xl font-semibold" style={{ color: theme.textSecondary }}>
                {totalCount}
              </span>
            </div>
          </div>

          <div className="w-full h-3 rounded-full bg-white/15 overflow-hidden mb-2">
            <motion.div
              className={`h-full bg-gradient-to-r ${theme.accent}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, type: "spring" }}
            />
          </div>
          <p className="text-sm font-semibold" style={{ color: theme.textPrimary }}>
            {progress}% hoàn thành 🎯
          </p>
        </Card>

        {/* Add Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Card theme={theme} hover={false}>
                <h3 className="text-base font-semibold mb-4" style={{ color: theme.textPrimary }}>
                  Thêm thử thách mới
                </h3>
                
                <div className="space-y-3">
                  <Input
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Tên thử thách (vd: Selfie ở công viên)"
                  />

                  <div>
                    <label className="text-sm mb-2 block" style={{ color: theme.textSecondary }}>
                      Tuần thực hiện
                    </label>
                    <div className="flex gap-2 flex-wrap">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(week => (
                        <motion.button
                          key={week}
                          onClick={() => setNewWeek(week)}
                          className={`px-4 py-2 rounded-xl font-semibold text-sm ${
                            newWeek === week
                              ? `bg-gradient-to-r ${theme.accent} text-white`
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Tuần {week}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button onClick={addChallenge} theme={theme} className="flex-1">
                      Thêm thử thách
                    </Button>
                    <Button 
                      onClick={() => {
                        setShowAddForm(false);
                        setNewTitle('');
                        setNewWeek(currentWeek);
                      }}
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

        {/* Challenges List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {challenges.length === 0 ? (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-lg mb-2" style={{ color: theme.textPrimary }}>
                  Chưa có thử thách nào 🎯
                </p>
                <p className="text-sm" style={{ color: theme.textSecondary }}>
                  Thêm thử thách đầu tiên để bắt đầu!
                </p>
              </motion.div>
            ) : (
              challenges
                .sort((a, b) => a.week - b.week)
                .map((challenge, idx) => {
                  const isCurrentWeek = challenge.week === currentWeek;
                  const isPast = challenge.week < currentWeek;
                  
                  return (
                    <motion.div
                      key={challenge.id}
                      layout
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
                    >
                      <Card 
                        theme={theme}
                        className={`${
                          isCurrentWeek && !challenge.completed
                            ? 'border-yellow-400/50 shadow-xl'
                            : challenge.completed
                            ? 'border-green-400/50'
                            : ''
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          {/* Challenge Icon/Photo */}
                          <motion.div
                            className={`w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden ${
                              challenge.completed && challenge.photo
                                ? ''
                                : challenge.completed
                                ? 'bg-green-500/20 border-2 border-green-400'
                                : isCurrentWeek
                                ? `bg-gradient-to-br ${theme.accent} bg-opacity-30 border-2 border-yellow-400`
                                : 'bg-white/5 border-2 border-white/20'
                            }`}
                            animate={isCurrentWeek && !challenge.completed ? {
                              scale: [1, 1.05, 1],
                              rotate: [0, 3, -3, 0],
                            } : {}}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            {challenge.photo ? (
                              <img 
                                src={challenge.photo} 
                                alt={challenge.title}
                                className="w-full h-full object-cover"
                              />
                            ) : challenge.completed ? (
                              <CheckCircle2 size={32} className="text-green-400" />
                            ) : (
                              <Camera size={32} className="text-white/70" />
                            )}
                          </motion.div>

                          {/* Challenge Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold" style={{ color: theme.textPrimary }}>
                                    {challenge.title}
                                  </h3>
                                  {isCurrentWeek && !challenge.completed && (
                                    <motion.span
                                      className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${theme.accent} text-white font-medium`}
                                      animate={{ scale: [1, 1.1, 1] }}
                                      transition={{ duration: 1.5, repeat: Infinity }}
                                    >
                                      Tuần này
                                    </motion.span>
                                  )}
                                </div>
                                
                                <div className="flex items-center gap-3 text-xs" style={{ color: theme.textSecondary }}>
                                  <span>📅 Tuần {challenge.week}</span>
                                  {challenge.completed && challenge.completedDate && (
                                    <span className="text-green-300">
                                      ✓ Hoàn thành {challenge.completedDate}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <motion.button
                                onClick={() => deleteChallenge(challenge.id)}
                                className="text-white/60 hover:text-red-300 p-2"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Trash2 size={18} />
                              </motion.button>
                            </div>

                            {/* Actions */}
                            {!challenge.completed && (isCurrentWeek || isPast) && (
                              <div className="flex gap-2 mt-3">
                                <label className="flex-1">
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                      if (e.target.files[0]) {
                                        handlePhotoUpload(challenge.id, e.target.files[0]);
                                      }
                                    }}
                                    className="hidden"
                                  />
                                  <motion.div
                                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r ${theme.accent} text-white text-sm font-semibold cursor-pointer`}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                  >
                                    <Upload size={16} />
                                    Upload ảnh thử thách
                                  </motion.div>
                                </label>

                                <motion.button
                                  onClick={() => markCompleted(challenge.id)}
                                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold"
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                >
                                  Đánh dấu hoàn thành
                                </motion.button>
                              </div>
                            )}

                            {challenge.completed && !challenge.photo && (
                              <div className="mt-3">
                                <label>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                      if (e.target.files[0]) {
                                        handlePhotoUpload(challenge.id, e.target.files[0]);
                                      }
                                    }}
                                    className="hidden"
                                  />
                                  <motion.div
                                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 text-blue-200 text-sm font-semibold cursor-pointer"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                  >
                                    <Camera size={16} />
                                    Thêm ảnh cho thử thách này
                                  </motion.div>
                                </label>
                              </div>
                            )}
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })
            )}
          </AnimatePresence>
        </div>

        {/* Tips */}
        <Card theme={theme} hover={false} className="text-center">
          <p className="text-sm" style={{ color: theme.textSecondary }}>
            💡 Mẹo: Upload ảnh để lưu lại kỷ niệm của thử thách. Mỗi tuần có thể tạo nhiều thử thách khác nhau!
          </p>
        </Card>
      </div>
    </motion.div>
  );
};
