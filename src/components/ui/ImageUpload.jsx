import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { Button } from './Button';

export const ImageUpload = ({ onUpload, theme, maxFiles = 10 }) => {
  const [previews, setPreviews] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    processFiles(files);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  };

  const processFiles = (files) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    imageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews(prev => [...prev, {
          id: Date.now() + Math.random(),
          file,
          preview: reader.result,
        }]);
        
        if (onUpload) {
          onUpload({
            id: Date.now(),
            src: reader.result,
            date: new Date().toLocaleDateString('vi-VN'),
            location: "Thêm địa điểm...",
            caption: "Thêm mô tả...",
            tags: [],
            favorite: false,
          });
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removePreview = (id) => {
    setPreviews(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-4">
      <div
        className={`relative border-2 border-dashed rounded-3xl p-8 text-center transition-all ${
          isDragging
            ? `border-pink-400 bg-gradient-to-br ${theme.cardBg}`
            : 'border-white/20 hover:border-white/40'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <motion.div
          animate={isDragging ? { scale: 1.05 } : { scale: 1 }}
        >
          <Upload size={48} className="mx-auto mb-4 text-pink-300" />
          <p className="text-lg font-semibold mb-2" style={{ color: theme.textPrimary }}>
            Kéo thả ảnh vào đây
          </p>
          <p className="text-sm" style={{ color: theme.textSecondary }}>
            hoặc nhấn để chọn file (tối đa {maxFiles} ảnh)
          </p>
        </motion.div>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {previews.map((item, idx) => (
            <motion.div
              key={item.id}
              className="relative aspect-square rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
            >
              <img
                src={item.preview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <motion.button
                  onClick={() => removePreview(item.id)}
                  className="p-2 rounded-full bg-red-500 text-white"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
