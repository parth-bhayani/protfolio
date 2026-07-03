import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 300);
          return 100;
        }
        const diff = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#030712] flex flex-col justify-center items-center z-50">
      <div className="text-center">
        {/* Glow Sphere */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        
        {/* Animated Typing Logo */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold font-outfit text-gradient mb-6"
        >
          PORTFOLIO.
        </motion.h1>

        {/* Outer progress bar */}
        <div className="w-64 h-1.5 bg-gray-900 rounded-full overflow-hidden border border-purple-500/10 mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-cyan-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        {/* Counter */}
        <span className="text-sm font-semibold tracking-widest text-cyan-400 font-mono">
          {progress}%
        </span>
      </div>
    </div>
  );
};
