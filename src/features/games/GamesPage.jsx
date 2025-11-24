import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dice5, Shuffle, ArrowLeft, Heart, Zap } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const GamesPage = ({ truthOrDareQuestions, wouldYouRatherQuestions, theme }) => {
  const [gameMode, setGameMode] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [todType, setTodType] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState({ player1: 0, player2: 0 });
  const [usedQuestions, setUsedQuestions] = useState([]);

  const getRandomTruthOrDare = (type) => {
    const questions = truthOrDareQuestions[type];
    const availableQuestions = questions.filter(q => !usedQuestions.includes(q));
    
    if (availableQuestions.length === 0) {
      setUsedQuestions([]);
      return questions[Math.floor(Math.random() * questions.length)];
    }
    
    const random = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
    setUsedQuestions(prev => [...prev, random]);
    setCurrentQuestion(random);
    setTodType(type);
    setSelectedOption(null);
  };

  const getRandomWouldYouRather = () => {
    const random = wouldYouRatherQuestions[Math.floor(Math.random() * wouldYouRatherQuestions.length)];
    setCurrentQuestion(random);
    setSelectedOption(null);
  };

  const resetGame = () => {
    setGameMode(null);
    setCurrentQuestion(null);
    setTodType(null);
    setSelectedOption(null);
    setUsedQuestions([]);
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
          <Dice5 size={28} className="text-pink-300" />
          Games cho hai người 🎮
        </motion.h2>

        <AnimatePresence mode="wait">
          {!gameMode ? (
            <motion.div
              key="game-select"
              className="grid md:grid-cols-2 gap-6"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
            >
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card theme={theme} className="text-center cursor-pointer h-full" onClick={() => setGameMode('tod')}>
                  <motion.div 
                    className="text-6xl mb-4"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🎭
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3" style={{ color: theme.textPrimary }}>
                    Truth or Dare
                  </h3>
                  <p className="text-sm mb-4" style={{ color: theme.textSecondary }}>
                    Trả lời câu hỏi hoặc thực hiện thử thách
                  </p>
                  <div className="flex justify-center gap-2">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-200 rounded-full text-xs">
                      {truthOrDareQuestions.truth.length} Truth
                    </span>
                    <span className="px-3 py-1 bg-red-500/20 text-red-200 rounded-full text-xs">
                      {truthOrDareQuestions.dare.length} Dare
                    </span>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card theme={theme} className="text-center cursor-pointer h-full" onClick={() => setGameMode('wyr')}>
                  <motion.div 
                    className="text-6xl mb-4"
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🤔
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3" style={{ color: theme.textPrimary }}>
                    Would You Rather
                  </h3>
                  <p className="text-sm mb-4" style={{ color: theme.textSecondary }}>
                    Chọn một trong hai tình huống
                  </p>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-200 rounded-full text-xs">
                    {wouldYouRatherQuestions.length} câu hỏi
                  </span>
                </Card>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="game-play"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
            >
              <Button 
                onClick={resetGame} 
                variant="secondary" 
                theme={theme}
                icon={ArrowLeft}
                className="mb-4"
              >
                Quay lại
              </Button>

              {gameMode === 'tod' ? (
                <TruthOrDareGame 
                  currentQuestion={currentQuestion}
                  todType={todType}
                  getRandomTruthOrDare={getRandomTruthOrDare}
                  theme={theme}
                />
              ) : (
                <WouldYouRatherGame
                  currentQuestion={currentQuestion}
                  selectedOption={selectedOption}
                  setSelectedOption={setSelectedOption}
                  getRandomWouldYouRather={getRandomWouldYouRather}
                  theme={theme}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// Truth or Dare Component
const TruthOrDareGame = ({ currentQuestion, todType, getRandomTruthOrDare, theme }) => {
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setCompleted(true);
    setTimeout(() => {
      setCompleted(false);
    }, 2000);
  };

  return (
    <>
      <Card theme={theme} hover={false}>
        <h3 className="text-lg font-semibold mb-6 text-center" style={{ color: theme.textPrimary }}>
          Chọn Truth hoặc Dare! 🎭
        </h3>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Button 
            onClick={() => getRandomTruthOrDare('truth')}
            theme={theme}
            className="py-6 text-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl">💬</span>
              <span>TRUTH</span>
            </div>
          </Button>
          <Button 
            onClick={() => getRandomTruthOrDare('dare')}
            theme={theme}
            className="py-6 text-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl">🎯</span>
              <span>DARE</span>
            </div>
          </Button>
        </div>

        <AnimatePresence mode="wait">
          {currentQuestion && (
            <motion.div
              key={currentQuestion}
              className={`p-8 rounded-3xl text-center relative overflow-hidden ${
                todType === 'truth' 
                  ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border-2 border-blue-500/40'
                  : 'bg-gradient-to-br from-red-500/20 to-orange-500/10 border-2 border-red-500/40'
              }`}
              initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <motion.div
                className="absolute top-4 right-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {todType === 'truth' ? '💬' : '🎯'}
              </motion.div>

              <motion.div
                className={`inline-block px-4 py-2 rounded-full text-sm font-bold mb-4 ${
                  todType === 'truth' 
                    ? 'bg-blue-500 text-white'
                    : 'bg-red-500 text-white'
                }`}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                {todType === 'truth' ? '💬 TRUTH' : '🎯 DARE'}
              </motion.div>
              
              <p className="text-xl md:text-2xl font-bold mb-6" style={{ color: theme.textPrimary }}>
                {currentQuestion}
              </p>

              <motion.button
                onClick={handleComplete}
                className={`px-8 py-4 rounded-2xl font-semibold text-white ${
                  completed 
                    ? 'bg-green-500'
                    : todType === 'truth'
                    ? 'bg-blue-500 hover:bg-blue-600'
                    : 'bg-red-500 hover:bg-red-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={completed ? { scale: [1, 1.2, 1] } : {}}
              >
                {completed ? '✓ Đã hoàn thành!' : 'Hoàn thành thử thách'}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {!currentQuestion && (
        <motion.p
          className="text-center text-sm mt-4"
          style={{ color: theme.textSecondary }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          ⬆️ Chọn Truth hoặc Dare để bắt đầu!
        </motion.p>
      )}
    </>
  );
};

// Would You Rather Component
const WouldYouRatherGame = ({ currentQuestion, selectedOption, setSelectedOption, getRandomWouldYouRather, theme }) => {
  const [votes, setVotes] = useState({ option1: 0, option2: 0 });
  const [showResults, setShowResults] = useState(false);

  const handleVote = (option) => {
    setSelectedOption(option);
    setVotes(prev => ({
      ...prev,
      [option]: prev[option] + 1
    }));
    setShowResults(true);
    
    setTimeout(() => {
      setShowResults(false);
    }, 3000);
  };

  const nextQuestion = () => {
    getRandomWouldYouRather();
    setSelectedOption(null);
    setShowResults(false);
  };

  const totalVotes = votes.option1 + votes.option2 || 1;

  return (
    <>
      <Card theme={theme} hover={false}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold" style={{ color: theme.textPrimary }}>
            Would You Rather? 🤔
          </h3>
          <Button 
            onClick={nextQuestion}
            icon={Shuffle}
            size="sm"
            theme={theme}
          >
            Câu khác
          </Button>
        </div>

        {!currentQuestion ? (
          <div className="text-center py-12">
            <Button 
              onClick={getRandomWouldYouRather}
              icon={Shuffle}
              theme={theme}
              className="mx-auto"
            >
              Bắt đầu chơi
            </Button>
          </div>
        ) : (
          <motion.div
            key={currentQuestion?.option1}
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Option 1 */}
            <motion.button
              onClick={() => !selectedOption && handleVote('option1')}
              disabled={!!selectedOption}
              className={`w-full p-6 rounded-3xl border-2 transition-all relative overflow-hidden ${
                selectedOption === 'option1'
                  ? `bg-gradient-to-br ${theme.accent} border-white/50`
                  : selectedOption
                  ? 'bg-white/5 border-white/10 opacity-50'
                  : 'bg-gradient-to-br from-white/10 to-white/5 border-white/20 hover:border-white/40 hover:scale-[1.02]'
              }`}
              whileHover={!selectedOption ? { y: -5 } : {}}
              whileTap={!selectedOption ? { scale: 0.98 } : {}}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <motion.span 
                    className="text-2xl"
                    animate={selectedOption === 'option1' ? { scale: [1, 1.3, 1] } : {}}
                  >
                    {selectedOption === 'option1' ? '✅' : '🅰️'}
                  </motion.span>
                  <p className="text-lg font-bold text-left flex-1" style={{ color: theme.textPrimary }}>
                    {currentQuestion.option1}
                  </p>
                </div>
                
                {showResults && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 pt-3 border-t border-white/20"
                  >
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span style={{ color: theme.textSecondary }}>
                        {Math.round((votes.option1 / totalVotes) * 100)}% chọn
                      </span>
                      <span className="font-semibold" style={{ color: theme.textPrimary }}>
                        {votes.option1} vote
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${theme.accent}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(votes.option1 / totalVotes) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              {selectedOption === 'option1' && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>

            {/* VS Divider */}
            <div className="flex items-center justify-center py-2">
              <motion.div
                className={`px-6 py-2 rounded-full bg-gradient-to-r ${theme.accent} text-white font-bold text-sm shadow-lg`}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                HOẶC
              </motion.div>
            </div>

            {/* Option 2 */}
            <motion.button
              onClick={() => !selectedOption && handleVote('option2')}
              disabled={!!selectedOption}
              className={`w-full p-6 rounded-3xl border-2 transition-all relative overflow-hidden ${
                selectedOption === 'option2'
                  ? `bg-gradient-to-br ${theme.accent} border-white/50`
                  : selectedOption
                  ? 'bg-white/5 border-white/10 opacity-50'
                  : 'bg-gradient-to-br from-white/10 to-white/5 border-white/20 hover:border-white/40 hover:scale-[1.02]'
              }`}
              whileHover={!selectedOption ? { y: -5 } : {}}
              whileTap={!selectedOption ? { scale: 0.98 } : {}}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <motion.span 
                    className="text-2xl"
                    animate={selectedOption === 'option2' ? { scale: [1, 1.3, 1] } : {}}
                  >
                    {selectedOption === 'option2' ? '✅' : '🅱️'}
                  </motion.span>
                  <p className="text-lg font-bold text-left flex-1" style={{ color: theme.textPrimary }}>
                    {currentQuestion.option2}
                  </p>
                </div>
                
                {showResults && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 pt-3 border-t border-white/20"
                  >
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span style={{ color: theme.textSecondary }}>
                        {Math.round((votes.option2 / totalVotes) * 100)}% chọn
                      </span>
                      <span className="font-semibold" style={{ color: theme.textPrimary }}>
                        {votes.option2} vote
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${theme.accent}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(votes.option2 / totalVotes) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              {selectedOption === 'option2' && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>
          </motion.div>
        )}
      </Card>

      {selectedOption && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Button 
            onClick={nextQuestion}
            icon={Shuffle}
            theme={theme}
            className="mt-4"
          >
            Câu hỏi tiếp theo
          </Button>
        </motion.div>
      )}
    </>
  );
};
