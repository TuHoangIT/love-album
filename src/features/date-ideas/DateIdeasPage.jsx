import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Shuffle, CheckCircle2, Check, Star } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const DateIdeasPage = ({ dateIdeas, setDateIdeas, theme }) => {
  const [filter, setFilter] = useState("all");
  const [randomIdea, setRandomIdea] = useState(null);
  
  const toggleDone = (id) => {
    setDateIdeas(prev => prev.map(d => d.id === id ? { ...d, done: !d.done } : d));
  };

  const setRating = (id, rating) => {
    setDateIdeas(prev => prev.map(d => d.id === id ? { ...d, rating } : d));
  };

  const getRandomIdea = () => {
    const undone = dateIdeas.filter(d => !d.done);
    if (undone.length === 0) return null;
    return undone[Math.floor(Math.random() * undone.length)];
  };

  const filteredIdeas = filter === "all" 
    ? dateIdeas 
    : dateIdeas.filter(d => d.category === filter);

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
          <Calendar size={28} className="text-pink-300" />
          Ý tưởng hẹn hò 💑
        </motion.h2>

        <Card theme={theme} className="text-center" hover={false}>
          <h3 className="text-lg font-semibold mb-4" style={{ color: theme.textPrimary }}>
            Không biết đi đâu? 🎲
          </h3>
          <Button
            onClick={() => setRandomIdea(getRandomIdea())}
            icon={Shuffle}
            theme={theme}
            className="mx-auto"
          >
            Random Date Idea
          </Button>
          
          {randomIdea && (
            <motion.div
              className="mt-4 p-4 bg-white/10 rounded-2xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-xl font-bold" style={{ color: theme.textPrimary }}>
                ✨ {randomIdea.title}
              </p>
              <p className="text-sm mt-1" style={{ color: theme.textSecondary }}>
                {randomIdea.category} • {randomIdea.budget} budget
              </p>
            </motion.div>
          )}
        </Card>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {["all", "romantic", "classic", "home", "adventure", "chill", "foodie"].map((cat) => (
            <Button
              key={cat}
              onClick={() => setFilter(cat)}
              size="sm"
              variant={filter === cat ? "primary" : "secondary"}
              theme={theme}
              className="whitespace-nowrap"
            >
              {cat === "all" ? "Tất cả" : cat}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filteredIdeas.map((idea, idx) => (
            <Card key={idea.id} delay={idx} theme={theme}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-base font-semibold" style={{ color: theme.textPrimary }}>
                    {idea.title}
                  </h3>
                  <div className="flex gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 bg-gradient-to-r ${theme.accent} bg-opacity-20 rounded-full`}
                      style={{ color: theme.textSecondary }}>
                      {idea.category}
                    </span>
                    <span className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-200 rounded-full">
                      {idea.budget}
                    </span>
                  </div>
                </div>
                <motion.button
                  onClick={() => toggleDone(idea.id)}
                  className={`p-2 rounded-full ${idea.done ? "bg-green-500/20" : "bg-white/10"}`}
                  whileTap={{ scale: 0.9 }}
                >
                  {idea.done ? (
                    <CheckCircle2 size={20} className="text-green-300" />
                  ) : (
                    <Check size={20} className="text-white/60" />
                  )}
                </motion.button>
              </div>

              {idea.done && (
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      onClick={() => setRating(idea.id, star)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Star
                        size={16}
                        className={star <= idea.rating ? "text-yellow-400 fill-yellow-400" : "text-white/30"}
                      />
                    </motion.button>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
