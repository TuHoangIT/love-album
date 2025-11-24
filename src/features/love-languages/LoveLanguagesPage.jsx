// src/features/love-languages/LoveLanguagesPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, RefreshCw } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const LoveLanguagesPage = ({ loveLanguages, myLanguage, setMyLanguage, herLanguage, setHerLanguage, theme, herName }) => {
  const [quizMode, setQuizMode] = useState(!myLanguage && !herLanguage);
  const [currentPerson, setCurrentPerson] = useState('me'); // 'me' or 'her'
  const [myScores, setMyScores] = useState({});
  const [herScores, setHerScores] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Flatten all questions
  const allQuestions = loveLanguages.flatMap(lang => 
    (lang.questions || []).map(q => ({ question: q, langId: lang.id }))
  );

  const currentQuestion = allQuestions[currentQuestionIndex];
  const progress = Math.round(((currentQuestionIndex + 1) / allQuestions.length) * 100);

  const answerQuestion = (score) => {
    const langId = currentQuestion.langId;
    
    if (currentPerson === 'me') {
      setMyScores(prev => ({
        ...prev,
        [langId]: (prev[langId] || 0) + score
      }));
    } else {
      setHerScores(prev => ({
        ...prev,
        [langId]: (prev[langId] || 0) + score
      }));
    }

    // Move to next question
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Finish current person's quiz
      if (currentPerson === 'me') {
        setCurrentPerson('her');
        setCurrentQuestionIndex(0);
      } else {
        finishQuiz();
      }
    }
  };

  const calculateTopLanguage = (scores) => {
    const entries = Object.entries(scores);
    if (entries.length === 0) return null;
    return entries.reduce((a, b) => a[1] > b[1] ? a : b)[0];
  };

  const finishQuiz = () => {
    setMyLanguage(calculateTopLanguage(myScores));
    setHerLanguage(calculateTopLanguage(herScores));
    setQuizMode(false);
  };

  const restartQuiz = () => {
    setQuizMode(true);
    setCurrentPerson('me');
    setMyScores({});
    setHerScores({});
    setCurrentQuestionIndex(0);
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
          <Heart size={28} className="text-pink-300" />
          Ngôn ngữ tình yêu 💝
        </motion.h2>

        {quizMode ? (
          <>
            <Card theme={theme} className="text-center" hover={false}>
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2" style={{ color: theme.textPrimary }}>
                  {currentPerson === 'me' ? 'Câu hỏi cho bạn' : `Câu hỏi cho ${herName}`}
                </h3>
                <p className="text-sm" style={{ color: theme.textSecondary }}>
                  Câu {currentQuestionIndex + 1}/{allQuestions.length}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden mb-6">
                <motion.div
                  className={`h-full bg-gradient-to-r ${theme.accent}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {currentQuestion && (
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-lg font-semibold mb-6" style={{ color: theme.textPrimary }}>
                    {currentQuestion.question}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    {[
                      { score: 1, label: 'Không đồng ý', color: 'from-gray-500 to-gray-600' },
                      { score: 2, label: 'Ít đồng ý', color: 'from-blue-500 to-blue-600' },
                      { score: 3, label: 'Trung lập', color: 'from-yellow-500 to-yellow-600' },
                      { score: 4, label: 'Đồng ý', color: 'from-orange-500 to-orange-600' },
                      { score: 5, label: 'Rất đồng ý', color: 'from-pink-500 to-red-500' },
                    ].map(option => (
                      <motion.button
                        key={option.score}
                        onClick={() => answerQuestion(option.score)}
                        className={`px-4 py-3 rounded-2xl bg-gradient-to-r ${option.color} text-white font-semibold text-sm`}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {option.score}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </Card>
          </>
        ) : (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <Card theme={theme} className="text-center">
                <h3 className="text-lg font-semibold mb-4" style={{ color: theme.textPrimary }}>
                  Ngôn ngữ tình yêu của bạn
                </h3>
                {myLanguage && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <motion.span 
                      className="text-6xl mb-4 block"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      {loveLanguages.find(l => l.id === myLanguage)?.icon}
                    </motion.span>
                    <h4 className="text-xl font-bold mb-2" style={{ color: theme.textPrimary }}>
                      {loveLanguages.find(l => l.id === myLanguage)?.name}
                    </h4>
                    <p className="text-sm" style={{ color: theme.textSecondary }}>
                      {loveLanguages.find(l => l.id === myLanguage)?.desc}
                    </p>
                  </motion.div>
                )}
              </Card>

              <Card theme={theme} className="text-center">
                <h3 className="text-lg font-semibold mb-4" style={{ color: theme.textPrimary }}>
                  Ngôn ngữ tình yêu của {herName}
                </h3>
                {herLanguage && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    <motion.span 
                      className="text-6xl mb-4 block"
                      animate={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      {loveLanguages.find(l => l.id === herLanguage)?.icon}
                    </motion.span>
                    <h4 className="text-xl font-bold mb-2" style={{ color: theme.textPrimary }}>
                      {loveLanguages.find(l => l.id === herLanguage)?.name}
                    </h4>
                    <p className="text-sm" style={{ color: theme.textSecondary }}>
                      {loveLanguages.find(l => l.id === herLanguage)?.desc}
                    </p>
                  </motion.div>
                )}
              </Card>
            </div>

            <Button 
              onClick={restartQuiz}
              icon={RefreshCw}
              variant="secondary"
              theme={theme}
              className="w-full sm:w-auto mx-auto"
            >
              Làm lại quiz
            </Button>
          </>
        )}
      </div>
    </motion.div>
  );
};
