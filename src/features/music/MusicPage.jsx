import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, Plus, Trash2, Edit3, ExternalLink } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Input';

export const MusicPage = ({ playlist, setPlaylist, theme }) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [url, setUrl] = useState('');
  const [memory, setMemory] = useState('');
  const [editingSong, setEditingSong] = useState(null);

  const addSong = () => {
    if (!title.trim()) return;
    setPlaylist(prev => [...prev, {
      id: Date.now(),
      title: title.trim(),
      artist: artist.trim(),
      url: url.trim(),
      memory: memory.trim(),
    }]);
    resetForm();
  };

  const updateSong = () => {
    if (!editingSong) return;
    setPlaylist(prev => prev.map(s => 
      s.id === editingSong.id 
        ? { ...s, title, artist, url, memory }
        : s
    ));
    setEditingSong(null);
    resetForm();
  };

  const removeSong = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa bài hát này?')) {
      setPlaylist(prev => prev.filter(s => s.id !== id));
    }
  };

  const resetForm = () => {
    setTitle('');
    setArtist('');
    setUrl('');
    setMemory('');
  };

  const startEdit = (song) => {
    setEditingSong(song);
    setTitle(song.title);
    setArtist(song.artist);
    setUrl(song.url);
    setMemory(song.memory);
  };

  return (
    <motion.div
      className="min-h-screen pt-24 pb-32 px-4 flex justify-center"
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <div className="w-full max-w-4xl space-y-6">
        <motion.h2 
          className="text-2xl font-bold flex items-center gap-3"
          style={{ color: theme.textPrimary }}
        >
          <Music2 size={28} className="text-pink-300" />
          Playlist của tụi mình 🎵
        </motion.h2>

        <Card theme={theme} hover={false}>
          <h3 className="text-base font-semibold mb-4" style={{ color: theme.textPrimary }}>
            {editingSong ? 'Chỉnh sửa bài hát' : 'Thêm bài hát mới'}
          </h3>
          
          <div className="space-y-3">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tên bài hát..."
            />
            
            <Input
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="Ca sĩ..."
            />

            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Link YouTube/Spotify... (không bắt buộc)"
            />

            <Textarea
              value={memory}
              onChange={(e) => setMemory(e.target.value)}
              placeholder="Kỷ niệm với bài hát này..."
              rows={2}
            />

            <div className="flex gap-3">
              <Button 
                onClick={editingSong ? updateSong : addSong} 
                icon={Plus} 
                theme={theme} 
                className="flex-1"
              >
                {editingSong ? 'Cập nhật' : 'Thêm vào playlist'}
              </Button>
              {editingSong && (
                <Button 
                  onClick={() => {
                    setEditingSong(null);
                    resetForm();
                  }}
                  variant="secondary"
                  theme={theme}
                >
                  Hủy
                </Button>
              )}
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {playlist.map((song, idx) => (
              <motion.div
                key={song.id}
                layout
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{
                  opacity: 0,
                  x: -50,
                  scale: 0.9,
                  transition: { duration: 0.3 },
                }}
              >
                <Card theme={theme}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-4 flex-1">
                      <motion.div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${theme.accent} bg-opacity-30 flex items-center justify-center flex-shrink-0`}
                        animate={{ 
                          scale: [1, 1.05, 1],
                          rotate: [0, 5, 0, -5, 0]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <Music2 size={28} className="text-white" />
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold mb-1 truncate" style={{ color: theme.textPrimary }}>
                          {song.title}
                        </h4>
                        {song.artist && (
                          <p className="text-xs mb-2 truncate" style={{ color: theme.textSecondary }}>
                            {song.artist}
                          </p>
                        )}
                        {song.memory && (
                          <p className="text-sm italic mb-2" style={{ color: theme.textSecondary }}>
                            💭 {song.memory}
                          </p>
                        )}
                        {song.url && (
                          <motion.a
                            href={song.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-pink-300 hover:text-pink-200"
                            whileHover={{ scale: 1.05 }}
                          >
                            <ExternalLink size={12} />
                            Nghe bài này
                          </motion.a>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <motion.button
                        onClick={() => startEdit(song)}
                        className="text-white/60 hover:text-blue-300 p-2"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Edit3 size={16} />
                      </motion.button>
                      <motion.button
                        onClick={() => removeSong(song.id)}
                        className="text-white/60 hover:text-red-300 p-2"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {playlist.length === 0 && (
            <motion.p
              className="text-center text-sm py-8"
              style={{ color: theme.textSecondary }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Chưa có bài hát nào trong playlist 🎵
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
