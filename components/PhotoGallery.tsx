import React from 'react';
import { motion } from 'framer-motion';
import { Photo } from '../types';

const photos: Photo[] = [
  { id: '1', url: 'https://picsum.photos/400/400?random=1', caption: 'My favorite smile' },
  { id: '2', url: 'https://picsum.photos/400/400?random=2', caption: 'Our happy day' },
  { id: '3', url: 'https://picsum.photos/400/400?random=3', caption: 'That cute face 😚' },
  { id: '4', url: 'https://picsum.photos/400/400?random=4', caption: 'Movie Date 🍿' },
  { id: '5', url: 'https://picsum.photos/400/400?random=5', caption: 'Our favorite escape 🌊' },
  { id: '6', url: 'https://picsum.photos/400/400?random=6', caption: 'Cheat Day 🍕' },
  { id: '7', url: 'https://picsum.photos/400/400?random=7', caption: 'Still cant beat me 🎮' },
  { id: '8', url: 'https://picsum.photos/400/400?random=8', caption: 'You looked amazing ✨' },
];

const PhotoGallery: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-pink-600 mb-6 text-center">Our Precious Moments 📸</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ 
              scale: 1.05,
              rotate: index % 2 === 0 ? 2 : -2,
              zIndex: 10,
              boxShadow: "0 10px 30px -5px rgba(236, 72, 153, 0.5)"
            }}
            transition={{ duration: 0.3 }}
            className="group relative aspect-square bg-gray-200 rounded-xl overflow-hidden shadow-md cursor-pointer border-2 border-transparent hover:border-pink-300"
          >
            <img 
              src={photo.url} 
              alt={photo.caption}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-900/90 via-pink-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <p className="text-white font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{photo.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PhotoGallery;