import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircleHeart, Calendar } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Input';

export const DailyQuestionsPage = ({ questions, questionAnswers, setQuestionAnswers, theme, herName }) => {
  const today = new Date().toDateString();
  const questionIndex = new Date().getDate() % questions.length;
  const todayQuestion = questions[questionIndex];
  
  const [myAnswer, setMyAnswer] = useState("");
  const [herAnswer, setHerAnswer] = useState("");

  const savedAnswer = questionAnswers.find(q => q.date === today);

  const saveAnswer = () => {
    if (!myAnswer.trim() && !herAnswer.trim()) return;
    
    setQuestionAnswers(prev => {
      const filtered = prev.filter(q => q.date !== today);
      return [...filtered, {
        date: today,
        question: todayQuestion,
        myAnswer: myAnswer.trim(),
        herAnswer: herAnswer.trim(),
      }];
    });
    setMyAnswer("");
    setHerAnswer("");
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
          <MessageCircleHeart size={28} className="text-pink-300" />
          Câu hỏi hôm nay 💭
        </motion.h2>

        <Card theme={theme} className="p-8 text-center" hover={false}>
          <motion.div
            className={`inline-block px-4 py-2 bg-gradient-to-r ${theme.accent} bg-opacity-20 rounded-full text-xs mb-4`}
            style={{ color: theme.textSecondary }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Ngày {new Date().getDate()} tháng {new Date().getMonth() + 1}
          </motion.div>
          
          <h3 className="text-2xl font-bold mb-6" style={{ color: theme.textPrimary }}>
            {todayQuestion}
          </h3>

          {!savedAnswer ? (
            <div className="space-y-4">
              <div className="text-left">
                <label className="text-sm mb-2 block" style={{ color: theme.textSecondary }}>
                  Câu trả lời của tôi:
                </label>
                <Textarea
                  value={myAnswer}
                  onChange={(e) => setMyAnswer(e.target.value)}
                  placeholder="Suy nghĩ của tôi..."
                  rows={3}
                />
              </div>

              <div className="text-left">
                <label className="text-sm mb-2 block" style={{ color: theme.textSecondary }}>
                  Câu trả lời của {herName}:
                </label>
                <Textarea
                  value={herAnswer}
                  onChange={(e) => setHerAnswer(e.target.value)}
                  placeholder="Suy nghĩ của em bé..."
                  rows={3}
                />
              </div>

              <Button onClick={saveAnswer} theme={theme} className="w-full">
                Lưu câu trả lời 💖
              </Button>
            </div>
          ) : (
            <div className="space-y-4 text-left">
              <div className="p-4 bg-white/5 rounded-2xl">
                <p className="text-xs text-pink-200 mb-2">Tôi:</p>
                <p style={{ color: theme.textPrimary }}>{savedAnswer.myAnswer}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl">
                <p className="text-xs text-purple-200 mb-2">{herName}:</p>
                <p style={{ color: theme.textPrimary }}>{savedAnswer.herAnswer}</p>
              </div>
              <p className="text-center text-xs" style={{ color: theme.textSecondary }}>
                ✨ Đã lưu câu trả lời hôm nay
              </p>
            </div>
          )}
        </Card>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold" style={{ color: theme.textPrimary }}>
            Lịch sử câu hỏi
          </h3>
          {questionAnswers.slice(0, 10).map((qa, idx) => (
            <Card key={qa.date} delay={idx} theme={theme}>
              <p className="text-xs mb-2" style={{ color: theme.textSecondary }}>
                {new Date(qa.date).toLocaleDateString('vi-VN')}
              </p>
              <p className="text-sm font-semibold mb-3" style={{ color: theme.textPrimary }}>
                {qa.question}
              </p>
              <div className="grid md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white/5 rounded-xl">
                  <p className="text-pink-200 mb-1">Tôi:</p>
                  <p style={{ color: theme.textSecondary }}>{qa.myAnswer}</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl">
                  <p className="text-purple-200 mb-1">{herName}:</p>
                  <p style={{ color: theme.textSecondary }}>{qa.herAnswer}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
