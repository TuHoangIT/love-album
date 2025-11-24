import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a0820] via-[#4a1942] to-[#2d0a1f] flex items-center justify-center p-4">
          <motion.div
            className="max-w-md w-full bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-center shadow-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            >
              <AlertTriangle size={64} className="text-yellow-400 mx-auto mb-4" />
            </motion.div>
            
            <h2 className="text-2xl font-bold text-white mb-2">
              Oops! Có lỗi xảy ra
            </h2>
            <p className="text-white/70 mb-6">
              Đừng lo, chỉ là lỗi nhỏ thôi. Hãy thử tải lại trang nhé! 💕
            </p>
            
            <motion.button
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw size={20} />
              Tải lại trang
            </motion.button>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}
