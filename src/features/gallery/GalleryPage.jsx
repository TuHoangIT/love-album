import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid3X3, Heart, MapPin, Calendar, X, ChevronLeft, ChevronRight, Upload, Edit3, Trash2 } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ImageUpload } from '../../components/ui/ImageUpload';
import { Input } from '../../components/ui/Input';

export const GalleryPage = ({ photos, setPhotos, theme }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState(null);
  const [filter, setFilter] = useState('all');

  const handleUpload = (newPhoto) => {
    setPhotos(prev => [newPhoto, ...prev]);
    setEditingPhoto(newPhoto);
  };

  const updatePhoto = (id, updates) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deletePhoto = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa ảnh này?')) {
      setPhotos(prev => prev.filter(p => p.id !== id));
    }
  };

  const toggleFavorite = (photoId) => {
    setPhotos(prev =>
      prev.map(p => (p.id === photoId ? { ...p, favorite: !p.favorite } : p))
    );
  };

  const filteredPhotos = filter === 'all' 
    ? photos 
    : filter === 'favorites'
    ? photos.filter(p => p.favorite)
    : photos.filter(p => p.tags?.includes(filter));

  return (
    <motion.div
      className="min-h-screen pt-24 pb-32 px-4 flex justify-center"
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <div className="w-full max-w-6xl">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <h2 className="text-2xl font-bold flex items-center gap-3" style={{ color: theme.textPrimary }}>
            <Grid3X3 size={28} className="text-pink-300" /> Album kỷ niệm
          </h2>
          
          <div className="flex gap-3">
            <Button 
              onClick={() => setShowUpload(!showUpload)}
              icon={Upload}
              theme={theme}
              size="sm"
            >
              {showUpload ? 'Đóng' : 'Thêm ảnh'}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showUpload && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <Card theme={theme} hover={false}>
                <ImageUpload onUpload={handleUpload} theme={theme} />
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {['all', 'favorites', 'romantic', 'firstdate', 'travel'].map((f) => (
            <Button
              key={f}
              onClick={() => setFilter(f)}
              size="sm"
              variant={filter === f ? "primary" : "secondary"}
              theme={theme}
              className="whitespace-nowrap"
            >
              {f === 'all' ? 'Tất cả' : f === 'favorites' ? '⭐ Yêu thích' : f}
            </Button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-black/30 shadow-xl"
                layout
                custom={idx}
                initial={{ opacity: 0, scale: 0.8, rotateY: -45 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 45 }}
                transition={{
                  delay: idx * 0.03,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 120,
                }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10, 
                  zIndex: 10,
                  rotateZ: 2,
                  boxShadow: `0 20px 40px -15px ${theme.glow}`,
                }}
              >
                <button onClick={() => setLightboxIndex(idx)} className="w-full h-full">
                  <motion.img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div 
                    className="absolute bottom-3 left-3 right-3 text-left text-xs text-white/95"
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-semibold truncate mb-1">{photo.caption}</p>
                    <p className="text-[11px] text-white/80 flex items-center gap-1">
                      <MapPin size={10} /> {photo.location}
                    </p>
                  </motion.div>
                </button>

                {/* Action Buttons */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(photo.id);
                    }}
                    className="p-2 rounded-full bg-black/60 backdrop-blur-sm"
                    whileHover={{ scale: 1.2, rotate: 12 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart
                      size={16}
                      className={photo.favorite ? "text-pink-400 fill-pink-400" : "text-white"}
                    />
                  </motion.button>
                  
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingPhoto(photo);
                    }}
                    className="p-2 rounded-full bg-black/60 backdrop-blur-sm"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Edit3 size={16} className="text-white" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredPhotos.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-lg" style={{ color: theme.textSecondary }}>
              {filter === 'all' ? 'Chưa có ảnh nào. Thêm ảnh đầu tiên nhé! 📸' : 'Không tìm thấy ảnh nào'}
            </p>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={filteredPhotos}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            setIndex={setLightboxIndex}
            theme={theme}
          />
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingPhoto && (
          <EditPhotoModal
            photo={editingPhoto}
            onClose={() => setEditingPhoto(null)}
            onSave={(updates) => {
              updatePhoto(editingPhoto.id, updates);
              setEditingPhoto(null);
            }}
            onDelete={() => {
              deletePhoto(editingPhoto.id);
              setEditingPhoto(null);
            }}
            theme={theme}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Lightbox = ({ photos, index, onClose, setIndex, theme }) => {
  const photo = photos[index];
  if (!photo) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.button
        className="absolute top-6 right-6 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm z-50"
        onClick={onClose}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
      >
        <X size={28} />
      </motion.button>

      <motion.button
        className="absolute left-6 text-white/80 hover:text-white p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm"
        onClick={(e) => {
          e.stopPropagation();
          setIndex((i) => (i - 1 + photos.length) % photos.length);
        }}
        whileHover={{ scale: 1.15, x: -5 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft size={32} />
      </motion.button>

      <motion.button
        className="absolute right-6 text-white/80 hover:text-white p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm"
        onClick={(e) => {
          e.stopPropagation();
          setIndex((i) => (i + 1) % photos.length);
        }}
        whileHover={{ scale: 1.15, x: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight size={32} />
      </motion.button>

      <div className="max-w-5xl w-full px-6" onClick={(e) => e.stopPropagation()}>
        <motion.img
          key={photo.id}
          src={photo.src}
          alt={photo.caption}
          className="w-full max-h-[75vh] object-contain rounded-3xl shadow-2xl"
          layoutId={`photo-${photo.id}`}
          initial={{ scale: 0.7, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.7, opacity: 0, y: 50 }}
          transition={{ duration: 0.5, type: "spring" }}
        />
        <motion.div
          className="mt-5 text-center text-white/95"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-xl font-bold mb-2">{photo.caption}</p>
          <div className="flex justify-center gap-5 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <Calendar size={15} /> {photo.date}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={15} /> {photo.location}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const EditPhotoModal = ({ photo, onClose, onSave, onDelete, theme }) => {
  const [caption, setCaption] = useState(photo.caption);
  const [location, setLocation] = useState(photo.location);
  const [date, setDate] = useState(photo.date);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={`max-w-2xl w-full bg-gradient-to-br ${theme.cardBg} backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl`}
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold" style={{ color: theme.textPrimary }}>
            Chỉnh sửa ảnh
          </h3>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm mb-2 block" style={{ color: theme.textSecondary }}>
              Mô tả
            </label>
            <Input
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Mô tả ảnh..."
            />
          </div>

          <div>
            <label className="text-sm mb-2 block" style={{ color: theme.textSecondary }}>
              Địa điểm
            </label>
            <Input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Địa điểm..."
            />
          </div>

          <div>
            <label className="text-sm mb-2 block" style={{ color: theme.textSecondary }}>
              Ngày
            </label>
            <Input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="DD/MM/YYYY"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={() => onSave({ caption, location, date })}
              theme={theme}
              className="flex-1"
            >
              Lưu thay đổi
            </Button>
            <Button
              onClick={onDelete}
              variant="secondary"
              theme={theme}
              icon={Trash2}
              className="bg-red-500/20 hover:bg-red-500/30 border-red-500/50"
            >
              Xóa
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
