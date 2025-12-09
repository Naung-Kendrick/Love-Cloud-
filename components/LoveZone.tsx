import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoveZone: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-10 px-4">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div 
            key="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-pink-600 mb-8">I love you ❤️</h2>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(true)}
              className="bg-pink-500 text-white text-xl font-bold py-4 px-10 rounded-full shadow-xl hover:bg-pink-600 transition-colors animate-pulse"
            >
              I love you too
            </motion.button>
            
            <div className="mt-12 grid grid-cols-3 gap-8 opacity-50">
               <span className="text-4xl animate-bounce">🧸</span>
               <span className="text-4xl animate-pulse">💝</span>
               <span className="text-4xl animate-bounce">🌹</span>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="letter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 md:p-12 rounded-2xl shadow-xl max-w-2xl w-full border-2 border-pink-100 relative"
          >
            <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-pink-400 hover:text-pink-600"
            >
                ✕
            </button>
            <h3 className="text-2xl font-bold text-pink-600 mb-6 border-b-2 border-pink-100 pb-4">Hi my love,</h3>
            
            <div className="prose prose-pink max-w-none text-gray-700 leading-relaxed font-serif text-lg h-96 overflow-y-auto pr-4 custom-scrollbar">
              <p className="mb-4">
                If you ever read this, always remember that I love you so much and you are more than enough for me.
                Don't ever think that anyone can do more than you because that's enough for me.
              </p>
              <p className="mb-4">
                Your time, attention, love, care, everything, is enough for me. I don't need anything more because you are enough.
                Just always remember that I love you very much, that I'm always here to cheer you up, that I always care
                and I'm always here to support you no matter what.
              </p>
              <p className="mb-4">
                I'm so grateful to have you in my life. ❤️
              </p>
              <div className="mt-8 text-right font-handwriting text-2xl text-pink-600">
                Forever yours,<br/>
                nezu
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoveZone;