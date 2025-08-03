// src/components/MusicPlayer.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // User interaction needed
        });
      }
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      onClick={togglePlay}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 bg-white/10 text-white backdrop-blur-md p-3 rounded-full border border-white/20 hover:scale-110 transition-all shadow-lg"
    >
      {isPlaying ? <Music className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
      <audio ref={audioRef} src="/lose-my-mind.mp3" loop />
    </motion.button>
  );
};

export default MusicPlayer;
