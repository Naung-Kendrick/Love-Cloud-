import React from 'react';
import { motion } from 'framer-motion';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex items-center justify-center relative z-10 px-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl max-w-md w-full text-center border-4 border-pink-300"
      >
        <div className="mb-6">
          <span className="text-6xl">💌</span>
        </div>
        <h1 className="text-4xl font-bold text-pink-600 mb-4 font-handwriting">Hello My Love! ❤️</h1>
        <p className="text-gray-600 mb-8 text-lg">I hope you enjoy your stay</p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="bg-gradient-to-r from-pink-400 to-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg text-lg"
        >
          Start Exploring
        </motion.button>
      </motion.div>
    </div>
  );
};

export default WelcomeScreen;