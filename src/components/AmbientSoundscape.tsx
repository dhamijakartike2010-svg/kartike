import React, { useState, useEffect, useRef } from 'react';
import { Howl } from 'howler';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 'ethereal',
    name: 'Ethereal Magic',
    url: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8ad679c.mp3?filename=ethereal-vibe-17482.mp3',
  },
  {
    id: 'nature',
    name: 'Mystic Forest',
    url: 'https://cdn.pixabay.com/download/audio/2021/11/25/audio_91b32e02d9.mp3?filename=ambient-night-forest-12348.mp3',
  }
];

export const AmbientSoundscape: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      soundRef.current?.pause();
    } else {
      if (!soundRef.current) {
        soundRef.current = new Howl({
          src: [TRACKS[currentTrack].url],
          html5: true,
          loop: true,
          volume: 0.3,
        });
      }
      soundRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    if (soundRef.current) {
      soundRef.current.unload();
    }
    const next = (currentTrack + 1) % TRACKS.length;
    setCurrentTrack(next);
    
    const newSound = new Howl({
      src: [TRACKS[next].url],
      html5: true,
      loop: true,
      volume: 0.3,
    });
    soundRef.current = newSound;
    if (isPlaying) {
      newSound.play();
    }
  };

  return (
    <div className="flex items-center gap-2">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        className="p-2 bg-brand-surface border border-brand-accent/20 rounded-full text-brand-accent hover:bg-brand-accent/10 transition-colors"
        title={isPlaying ? "Mute Magic" : "Unmute Magic"}
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </motion.button>

      <AnimatePresence>
        {isPlaying && (
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            onClick={nextTrack}
            className="flex items-center gap-2 px-3 py-1 bg-brand-surface/50 border border-brand-accent/10 rounded-full text-[10px] font-display uppercase tracking-widest text-brand-accent/80 hover:bg-brand-accent/5 transition-all"
          >
            <Music size={12} />
            <span>{TRACKS[currentTrack].name}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
