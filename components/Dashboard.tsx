import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, Image, StickyNote, Volume2, VolumeX } from 'lucide-react';
import { Tab } from '../types';
import LoveZone from './LoveZone';
import MusicGallery from './MusicGallery';
import PhotoGallery from './PhotoGallery';
import Notes from './Notes';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.LOVE_ZONE);
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      if (isMusicPlaying) {
        audioRef.current.play().catch((e) => {
          console.log("Audio autoplay blocked:", e);
          setIsMusicPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isMusicPlaying]);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.LOVE_ZONE:
        return <LoveZone />;
      case Tab.MUSIC:
        return <MusicGallery />;
      case Tab.GALLERY:
        return <PhotoGallery />;
      case Tab.NOTES:
        return <Notes />;
      default:
        return <LoveZone />;
    }
  };

  const tabs = [
    { id: Tab.LOVE_ZONE, label: 'Love Zone', icon: Heart },
    { id: Tab.MUSIC, label: 'Music', icon: Music },
    { id: Tab.GALLERY, label: 'Gallery', icon: Image },
    { id: Tab.NOTES, label: 'Notes', icon: StickyNote },
  ];

  return (
    <div className="min-h-screen relative z-10 pb-10">
      <div className="bg-pink-600 text-white p-6 shadow-md relative">
        <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl font-bold mb-1">For My Baby 💖</h1>
            <p className="text-pink-100 text-sm">A special place just for you</p>
        </div>
        
        <button
          onClick={() => setIsMusicPlaying(!isMusicPlaying)}
          className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-6 p-2 bg-pink-500/50 hover:bg-pink-500 backdrop-blur-sm rounded-full transition-all shadow-sm border border-pink-400/30"
          title={isMusicPlaying ? "Pause Music" : "Play Music"}
        >
          {isMusicPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </div>

      <div className="max-w-4xl mx-auto mt-6 px-4">
        <div className="flex flex-wrap justify-center gap-2 mb-8 bg-white/50 p-2 rounded-2xl backdrop-blur-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 font-semibold text-sm sm:text-base ${
                  activeTab === tab.id
                    ? 'bg-pink-500 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-600 hover:bg-pink-50'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="min-h-[400px]"
        >
          {renderContent()}
        </motion.div>
      </div>

      <div className="text-center mt-12 text-pink-400 text-sm font-medium opacity-70">
        Made with all my love ❤️
      </div>

      <audio
        ref={audioRef}
        loop
        src="https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e6/Gymnop%C3%A9die_No._1.ogg/Gymnop%C3%A9die_No._1.ogg.mp3"
      />
    </div>
  );
};

export default Dashboard;