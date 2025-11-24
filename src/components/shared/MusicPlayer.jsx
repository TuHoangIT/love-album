import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, X, Maximize2, Minimize2 } from 'lucide-react';

export const MusicPlayer = ({ playlist, theme }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const progressBarRef = useRef(null);

  const currentSong = playlist[currentIndex];
  const hasValidPlaylist = playlist && playlist.length > 0 && playlist.some(s => s.url);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => playNext();

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentIndex]);

  const togglePlay = () => {
    if (!currentSong?.url) return;
    
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => {
          console.error('Playback error:', err);
          alert('Không thể phát nhạc. Vui lòng thêm link YouTube hoặc file audio hợp lệ.');
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playNext = () => {
    setCurrentIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const playPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
  };

  const handleProgressClick = (e) => {
    if (!audioRef.current || !progressBarRef.current) return;
    
    const rect = progressBarRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (audioRef.current && currentSong?.url) {
      // Convert YouTube URL to embed if needed
      let audioUrl = currentSong.url;
      
      // For YouTube links, we'll need to use YouTube IFrame API or similar
      // For now, accept direct audio URLs
      if (!audioUrl.includes('youtube.com') && !audioUrl.includes('youtu.be')) {
        audioRef.current.src = audioUrl;
        if (isPlaying) {
          audioRef.current.play().catch(console.error);
        }
      }
    }
  }, [currentIndex, currentSong]);

  if (!hasValidPlaylist) return null;

  return (
    <>
      {/* Floating Music Button */}
      <motion.button
        onClick={() => setShowPlayer(!showPlayer)}
        className={`fixed top-4 right-4 z-50 p-4 rounded-full shadow-2xl backdrop-blur-sm ${
          isPlaying 
            ? `bg-gradient-to-r ${theme.accent}` 
            : 'bg-gradient-to-r from-white/20 to-white/10'
        }`}
        whileHover={{ scale: 1.1, rotate: 15 }}
        whileTap={{ scale: 0.9 }}
        animate={isPlaying ? {
          boxShadow: [
            `0 0 20px ${theme.glow}`,
            `0 0 40px ${theme.glow}`,
            `0 0 20px ${theme.glow}`,
          ],
        } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Music2 size={24} className="text-white" />
      </motion.button>

      {/* Music Player Panel */}
      <AnimatePresence>
        {showPlayer && (
          <motion.div
            className={`fixed ${isExpanded ? 'inset-4' : 'top-20 right-4'} z-50 ${isExpanded ? 'w-auto' : 'w-80 sm:w-96'} bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden`}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h3 className="text-lg font-bold flex items-center gap-2" style={{ color: theme.textPrimary }}>
                <Music2 size={20} className="text-pink-300" />
                Now Playing 🎵
              </h3>
              <div className="flex gap-2">
                <motion.button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-2 rounded-full hover:bg-white/10"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isExpanded ? <Minimize2 size={20} className="text-white/80" /> : <Maximize2 size={20} className="text-white/80" />}
                </motion.button>
                <motion.button
                  onClick={() => setShowPlayer(false)}
                  className="p-2 rounded-full hover:bg-white/10"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} className="text-white/80" />
                </motion.button>
              </div>
            </div>

            <div className="p-6">
              {currentSong ? (
                <>
                  {/* Album Art / Visualizer */}
                  <motion.div
                    className={`relative w-full ${isExpanded ? 'h-64 sm:h-96' : 'h-48'} rounded-2xl bg-gradient-to-br ${theme.accent} mb-6 overflow-hidden`}
                    animate={isPlaying ? {
                      boxShadow: [
                        `0 0 30px ${theme.glow}`,
                        `0 0 50px ${theme.glow}`,
                        `0 0 30px ${theme.glow}`,
                      ],
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={isPlaying ? {
                          rotate: 360,
                          scale: [1, 1.2, 1],
                        } : {}}
                        transition={{
                          rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                          scale: { duration: 2, repeat: Infinity },
                        }}
                      >
                        <Music2 size={isExpanded ? 120 : 80} className="text-white/30" />
                      </motion.div>
                    </div>

                    {/* Animated waves when playing */}
                    {isPlaying && (
                      <div className="absolute inset-0 flex items-end justify-center gap-1 p-4">
                        {Array.from({ length: 20 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-1 bg-white/40 rounded-full"
                            animate={{
                              height: ["20%", `${Math.random() * 80 + 20}%`, "20%"],
                            }}
                            transition={{
                              duration: 0.5 + Math.random() * 0.5,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: i * 0.05,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </motion.div>

                  {/* Song Info */}
                  <div className="mb-6 text-center">
                    <motion.h4 
                      className="text-xl font-bold mb-2" 
                      style={{ color: theme.textPrimary }}
                      animate={{ opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {currentSong.title}
                    </motion.h4>
                    {currentSong.artist && (
                      <p className="text-sm mb-1" style={{ color: theme.textSecondary }}>
                        {currentSong.artist}
                      </p>
                    )}
                    {currentSong.memory && (
                      <p className="text-xs italic" style={{ color: theme.textSecondary }}>
                        💭 {currentSong.memory}
                      </p>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div 
                      ref={progressBarRef}
                      onClick={handleProgressClick}
                      className="w-full h-2 bg-white/20 rounded-full cursor-pointer overflow-hidden group"
                    >
                      <motion.div
                        className={`h-full bg-gradient-to-r ${theme.accent} relative`}
                        style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
                      >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.div>
                    </div>
                    <div className="flex justify-between text-xs mt-1" style={{ color: theme.textSecondary }}>
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <motion.button
                      onClick={playPrevious}
                      className="p-3 rounded-full bg-white/10 hover:bg-white/20"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <SkipBack size={24} className="text-white" />
                    </motion.button>

                    <motion.button
                      onClick={togglePlay}
                      className={`p-5 rounded-full bg-gradient-to-r ${theme.accent} shadow-lg`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      animate={isPlaying ? {
                        boxShadow: [
                          `0 0 20px ${theme.glow}`,
                          `0 0 30px ${theme.glow}`,
                          `0 0 20px ${theme.glow}`,
                        ],
                      } : {}}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      {isPlaying ? (
                        <Pause size={28} className="text-white" />
                      ) : (
                        <Play size={28} className="text-white ml-1" />
                      )}
                    </motion.button>

                    <motion.button
                      onClick={playNext}
                      className="p-3 rounded-full bg-white/10 hover:bg-white/20"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <SkipForward size={24} className="text-white" />
                    </motion.button>
                  </div>

                  {/* Volume Control */}
                  <div className="flex items-center gap-3">
                    <motion.button
                      onClick={() => setIsMuted(!isMuted)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {isMuted ? (
                        <VolumeX size={20} className="text-white/60" />
                      ) : (
                        <Volume2 size={20} className="text-white/60" />
                      )}
                    </motion.button>
                    <div className="flex-1 relative group">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={(e) => {
                          setVolume(parseFloat(e.target.value));
                          setIsMuted(false);
                        }}
                        className="w-full h-2 bg-white/20 rounded-full appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, ${theme.particle} 0%, ${theme.particle} ${volume * 100}%, rgba(255,255,255,0.2) ${volume * 100}%, rgba(255,255,255,0.2) 100%)`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-white/60 w-10 text-right">
                      {Math.round(volume * 100)}%
                    </span>
                  </div>

                  {/* Playlist Queue */}
                  {isExpanded && playlist.length > 1 && (
                    <motion.div
                      className="mt-6 pt-6 border-t border-white/10"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                    >
                      <h4 className="text-sm font-semibold mb-3" style={{ color: theme.textSecondary }}>
                        Danh sách phát ({playlist.length} bài)
                      </h4>
                      <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-hide">
                        {playlist.map((song, idx) => (
                          <motion.button
                            key={song.id}
                            onClick={() => {
                              setCurrentIndex(idx);
                              setIsPlaying(true);
                            }}
                            className={`w-full p-3 rounded-xl text-left transition-colors ${
                              idx === currentIndex
                                ? `bg-gradient-to-r ${theme.accent} bg-opacity-20 border border-white/30`
                                : 'bg-white/5 hover:bg-white/10'
                            }`}
                            whileHover={{ x: 5 }}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">
                                {idx === currentIndex && isPlaying ? '🔊' : '🎵'}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold truncate text-sm" style={{ color: theme.textPrimary }}>
                                  {song.title}
                                </p>
                                {song.artist && (
                                  <p className="text-xs truncate" style={{ color: theme.textSecondary }}>
                                    {song.artist}
                                  </p>
                                )}
                              </div>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Hidden Audio Element */}
                  <audio
                    ref={audioRef}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    preload="metadata"
                  />
                </>
              ) : (
                <div className="text-center py-12">
                  <p className="text-sm" style={{ color: theme.textSecondary }}>
                    Chưa có bài hát nào trong playlist 🎵
                  </p>
                  <p className="text-xs mt-2" style={{ color: theme.textSecondary }}>
                    Thêm bài hát ở trang Music
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}