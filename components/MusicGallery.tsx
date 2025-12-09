import React, { useState } from 'react';
import { Play, Pause, Music, Pencil, Check, X } from 'lucide-react';
import { Song } from '../types';

const initialSongs: Song[] = [
  { id: '1', title: 'Until I Found You', artist: 'Stephen Sanchez', duration: '2:58' },
  { id: '2', title: 'Huwaga', artist: 'Tatin DC', duration: '4:12' },
  { id: '3', title: 'Nothing', artist: 'Bruno Major', duration: '3:43' },
  { id: '4', title: 'Double Take', artist: 'Dhruv', duration: '2:52' },
  { id: '5', title: 'Those Eyes', artist: 'New West', duration: '3:40' },
];

const MusicGallery: React.FC = () => {
  const [songs, setSongs] = useState<Song[]>(initialSongs);
  const [playing, setPlaying] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Song>>({});

  const togglePlay = (id: string) => {
    if (playing === id) {
      setPlaying(null);
    } else {
      setPlaying(id);
    }
  };

  const startEditing = (song: Song) => {
    setEditingId(song.id);
    setEditForm({ ...song });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveSong = () => {
    if (!editingId) return;
    
    setSongs(songs.map(song => 
      song.id === editingId ? { ...song, ...editForm } as Song : song
    ));
    setEditingId(null);
    setEditForm({});
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveSong();
    } else if (e.key === 'Escape') {
      cancelEditing();
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-pink-600 mb-6 flex items-center gap-2">
        <Music className="w-6 h-6" /> Songs that remind me of you 🎵
      </h2>
      
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-pink-100">
        {songs.map((song, index) => {
          const isEditing = editingId === song.id;
          
          return (
            <div 
              key={song.id}
              className={`flex items-center justify-between p-4 hover:bg-pink-50 transition-colors ${
                index !== songs.length - 1 ? 'border-b border-pink-50' : ''
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 font-bold flex-shrink-0">
                  {index + 1}
                </div>
                
                <div className="flex-1 min-w-0 mr-4">
                  {isEditing ? (
                    <div className="space-y-2" onKeyDown={handleKeyDown}>
                      <input
                        type="text"
                        value={editForm.title || ''}
                        onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                        className="w-full px-2 py-1 text-sm font-bold border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
                        placeholder="Song Title"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={editForm.artist || ''}
                          onChange={(e) => setEditForm({...editForm, artist: e.target.value})}
                          className="flex-1 px-2 py-1 text-xs border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
                          placeholder="Artist"
                        />
                         <input
                          type="text"
                          value={editForm.duration || ''}
                          onChange={(e) => setEditForm({...editForm, duration: e.target.value})}
                          className="w-16 px-2 py-1 text-xs border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
                          placeholder="Time"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h3 className="font-bold text-gray-800 truncate">{song.title}</h3>
                      <p className="text-sm text-gray-500 truncate">{song.artist} • {song.duration}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {isEditing ? (
                  <>
                    <button 
                      onClick={saveSong}
                      className="p-2 text-green-500 hover:bg-green-100 rounded-full transition-colors"
                      title="Save"
                    >
                      <Check size={18} />
                    </button>
                    <button 
                      onClick={cancelEditing}
                      className="p-2 text-red-500 hover:bg-red-100 rounded-full transition-colors"
                      title="Cancel"
                    >
                      <X size={18} />
                    </button>
                  </>
                ) : (
                  <>
                     <button 
                      onClick={() => startEditing(song)}
                      className="p-2 text-gray-400 hover:text-pink-500 hover:bg-pink-100 rounded-full transition-colors"
                      title="Edit Song"
                    >
                      <Pencil size={16} />
                    </button>
                    <button 
                      onClick={() => togglePlay(song.id)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        playing === song.id 
                          ? 'bg-pink-500 text-white shadow-md scale-110' 
                          : 'bg-white text-pink-500 border border-pink-200 hover:border-pink-500'
                      }`}
                    >
                      {playing === song.id ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-center text-pink-400 text-sm">
        * Imagine our song playing in the background * 🎶
      </div>
    </div>
  );
};

export default MusicGallery;