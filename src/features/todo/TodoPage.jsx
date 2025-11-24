import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ListTodo, Plus, Check, Trash2 } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const TodoPage = ({ todos, setTodos, theme }) => {
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: input.trim(), done: false },
    ]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const doneCount = todos.filter((t) => t.done).length;
  const total = todos.length || 1;
  const progress = Math.round((doneCount / total) * 100);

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
          <ListTodo size={28} className="text-pink-300" />
          Những điều tụi mình sẽ làm cùng nhau
        </motion.h2>

        <div className="flex gap-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Thêm một điều tụi mình sẽ làm cùng nhau..."
            className="flex-1"
          />
          <Button onClick={addTodo} icon={Plus} theme={theme} />
        </div>

        <Card theme={theme} hover={false}>
          <div className="flex items-center justify-between text-sm mb-3" style={{ color: theme.textSecondary }}>
            <span>
              Hoàn thành:{" "}
              <span className="font-bold" style={{ color: theme.textPrimary }}>
                {doneCount}/{total}
              </span>
            </span>
            <motion.span
              className="font-semibold text-pink-200"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {progress}% hoàn thành
            </motion.span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${theme.accent}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            />
          </div>
        </Card>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {todos.map((todo, idx) => (
              <motion.div
                key={todo.id}
                className={`bg-gradient-to-br ${theme.cardBg} border border-white/20 rounded-2xl px-5 py-4 flex items-center justify-between gap-3 shadow-lg`}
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
                whileHover={{ y: -5, scale: 1.02 }}
                layout
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className="flex items-center gap-3 flex-1 text-left"
                >
                  <motion.div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      todo.done
                        ? `bg-gradient-to-r ${theme.accent} border-transparent`
                        : "border-white/40"
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <AnimatePresence>
                      {todo.done && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 180 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Check size={14} className="text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                  <motion.span
                    className={`text-sm transition-all ${
                      todo.done ? "text-white/50 line-through" : ""
                    }`}
                    style={!todo.done ? { color: theme.textPrimary } : {}}
                    animate={todo.done ? { opacity: [1, 0.5] } : { opacity: 1 }}
                  >
                    {todo.text}
                  </motion.span>
                </button>
                <motion.button
                  onClick={() => removeTodo(todo.id)}
                  className="text-white/60 hover:text-red-300 p-2 rounded-lg hover:bg-red-500/10"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Trash2 size={16} />
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
          {todos.length === 0 && (
            <motion.p
              className="text-sm text-center py-8"
              style={{ color: theme.textSecondary }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Chưa có mục nào, thêm vài điều tụi mình muốn làm nhé 💗
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
