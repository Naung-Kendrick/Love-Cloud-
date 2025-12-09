import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface PasscodeScreenProps {
  onUnlock: () => void;
}

const PasscodeScreen: React.FC<PasscodeScreenProps> = ({ onUnlock }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  // Clear error message automatically with cleanup to avoid memory leaks
  useEffect(() => {
    let timer: number;
    if (error) {
      timer = setTimeout(() => setError(''), 3000);
    }
    return () => clearTimeout(timer);
  }, [error]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // The magic word from the video seems to be a variation of "princess" or "love"
    // We'll accept a few common romantic variations for better UX in this demo
    const validPasswords = ['princess', 'love', 'i love you', 'forever', 'magic word'];
    
    if (validPasswords.some(pw => input.toLowerCase().trim().includes(pw))) {
      onUnlock();
    } else {
      setError('Oops! Wrong magic word, princess. 💔');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative z-10 px-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border-4 border-pink-200"
      >
        <h1 className="text-3xl font-bold text-pink-600 mb-2">Hey pretty, what's the</h1>
        <h1 className="text-3xl font-bold text-pink-600 mb-8">magic word? ❤️</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="magic word here princess..."
            className="w-full px-6 py-4 rounded-full border-2 border-pink-300 focus:border-pink-500 focus:outline-none text-center text-lg text-pink-600 placeholder-pink-300"
            autoFocus
          />
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-pink-500 text-white font-bold py-3 rounded-full shadow-lg hover:bg-pink-600 transition-colors"
          >
            Enter
          </motion.button>
        </form>

        {error && (
            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-red-100 text-red-500 rounded-xl text-sm font-medium"
            >
                {error}
            </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default PasscodeScreen;