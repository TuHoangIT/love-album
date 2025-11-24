import React from 'react';
import { motion } from 'framer-motion';
import { Book, Coffee, Heart, Palmtree } from 'lucide-react';
import { pageVariants, cardVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export const ForgetMeNotPage = ({ notes, setNotes, theme, herName }) => {
  const updateNote = (key, value) => {
    setNotes(prev => ({ ...prev, [key]: value }));
  };

  const noteFields = [
    { key: 'favoriteFood', label: 'Món ăn yêu thích', icon: Heart, placeholder: 'Phở, bún chả...' },
    { key: 'coffeeOrder', label: 'Coffee order', icon: Coffee, placeholder: 'Latte ít đường...' },
    { key: 'clothingSize', label: 'Size quần áo', icon: null, placeholder: 'S, M, L...' },
    { key: 'favoriteColor', label: 'Màu sắc ưa thích', icon: null, placeholder: 'Hồng, tím...' },
    { key: 'allergies', label: 'Dị ứng / Kiêng', icon: null, placeholder: 'Hải sản, sữa...' },
    { key: 'dreamDestination', label: 'Nơi muốn đi nhất', icon: Palmtree, placeholder: 'Đà Lạt, Phú Quốc...' },
    { key: 'favoriteMovie', label: 'Phim yêu thích', icon: null, placeholder: 'Tên phim...' },
    { key: 'comfortFood', label: 'Món ăn khi buồn', icon: Heart, placeholder: 'Kem, chocolate...' },
  ];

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
          <Book size={28} className="text-pink-300" />
          Ghi nhớ về {herName} 📝
        </motion.h2>

        <Card theme={theme} hover={false}>
          <p className="text-sm mb-4" style={{ color: theme.textSecondary }}>
            Những điều nhỏ nhặt về em bé để luôn nhớ và quan tâm chu đáo hơn 💗
          </p>
        </Card>

        <div className="grid md:grid-cols-2 gap-4">
          {noteFields.map((field, idx) => (
            <Card key={field.key} delay={idx} theme={theme}>
              <label className="text-sm font-semibold mb-2 block flex items-center gap-2"
                style={{ color: theme.textPrimary }}>
                {field.icon && <field.icon size={16} className="text-pink-300" />}
                {field.label}
              </label>
              <Input
                value={notes[field.key] || ''}
                onChange={(e) => updateNote(field.key, e.target.value)}
                placeholder={field.placeholder}
              />
            </Card>
          ))}
        </div>

        <Card theme={theme} className="text-center" hover={false}>
          <p className="text-xs" style={{ color: theme.textSecondary }}>
            ✨ Tất cả thông tin được lưu tự động
          </p>
        </Card>
      </div>
    </motion.div>
  );
};
