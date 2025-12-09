import React from 'react';
import { motion } from 'framer-motion';
import { Note } from '../types';

const notes: Note[] = [
  { id: '1', content: "Don't forget to drink water, my love 💧", icon: '❤️' },
  { id: '2', content: "Smile today, you're the prettiest person I know 🥰", icon: '😊' },
  { id: '3', content: "Take a deep breath — everything will be okay ☁️", icon: '🌟' },
  { id: '4', content: "I'm proud of you, always 🏆", icon: '🦁' },
  { id: '5', content: "You make my world so much brighter ☀️", icon: '🌻' },
  { id: '6', content: "Can't wait to hug you again 🫂", icon: '🧸' },
];

const Notes: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-pink-600 mb-6">Random Little Notes 📝</h2>
      
      <div className="space-y-4">
        {notes.map((note, index) => (
          <motion.div
            key={note.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-pink-400 flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <span className="text-2xl">{note.icon}</span>
            <p className="text-gray-700 font-medium">{note.content}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Notes;