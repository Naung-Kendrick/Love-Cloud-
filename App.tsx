import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppState } from './types';
import FloatingHearts from './components/FloatingHearts';
import PasscodeScreen from './components/PasscodeScreen';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LOCKED);

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-pink-50 selection:bg-pink-200">
      <FloatingHearts />
      
      <AnimatePresence mode="wait">
        {appState === AppState.LOCKED && (
          <motion.div
            key="locked"
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0"
          >
            <PasscodeScreen onUnlock={() => setAppState(AppState.WELCOME)} />
          </motion.div>
        )}

        {appState === AppState.WELCOME && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="absolute inset-0"
          >
            <WelcomeScreen onStart={() => setAppState(AppState.DASHBOARD)} />
          </motion.div>
        )}

        {appState === AppState.DASHBOARD && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative"
          >
            <Dashboard />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;