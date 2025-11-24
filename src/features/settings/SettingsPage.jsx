// src/features/settings/SettingsPage.jsx - UPDATED
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Download, Upload, Trash2, Shield, Palette, Info, Moon, Sun } from 'lucide-react';
import { pageVariants } from '../../constants/animations';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { exportData, importData, clearAllData } from '../../utils/dataManager';

export const SettingsPage = ({ theme, themes, setTheme, isDarkMode, toggleThemeMode }) => {
  const [notification, setNotification] = useState(null);

  const handleExport = () => {
    try {
      const result = exportData();
      setNotification(result);
      setTimeout(() => setNotification(null), 3000);
    } catch (error) {
      setNotification({ success: false, message: 'Lỗi khi xuất dữ liệu!' });
    }
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const result = await importData(file);
      setNotification(result);
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      setNotification({ success: false, message: error.message || 'File backup không hợp lệ!' });
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const calculateStorageUsage = () => {
    try {
      let total = 0;
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          total += (localStorage[key]?.length || 0) + key.length;
        }
      }
      return (total / 1024 / 1024).toFixed(2);
    } catch (error) {
      console.error('Storage calculation error:', error);
      return '0.00';
    }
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
          <Settings size={28} className="text-pink-300" />
          Cài đặt ⚙️
        </motion.h2>

        {/* Notification */}
        {notification && (
          <motion.div
            className={`p-4 rounded-2xl ${
              notification.success 
                ? 'bg-green-500/20 border border-green-500/50 text-green-200'
                : 'bg-red-500/20 border border-red-500/50 text-red-200'
            }`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {notification.message}
          </motion.div>
        )}

        {/* Dark/Light Mode Toggle */}
        <Card theme={theme} hover={false}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDarkMode ? (
                <Moon size={20} className="text-purple-300" />
              ) : (
                <Sun size={20} className="text-yellow-300" />
              )}
              <div>
                <h3 className="text-base font-semibold" style={{ color: theme.textPrimary }}>
                  Chế độ {isDarkMode ? 'Tối' : 'Sáng'}
                </h3>
                <p className="text-xs" style={{ color: theme.textSecondary }}>
                  Chuyển đổi giữa dark mode và light mode
                </p>
              </div>
            </div>
            
            <motion.button
              onClick={toggleThemeMode}
              className={`relative w-16 h-8 rounded-full transition-colors ${
                isDarkMode ? 'bg-purple-500' : 'bg-yellow-400'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center"
                animate={{ x: isDarkMode ? 32 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {isDarkMode ? (
                  <Moon size={14} className="text-purple-500" />
                ) : (
                  <Sun size={14} className="text-yellow-500" />
                )}
              </motion.div>
            </motion.button>
          </div>
        </Card>

        {/* Themes */}
        <Card theme={theme} hover={false}>
          <div className="flex items-center gap-3 mb-4">
            <Palette size={20} className="text-pink-300" />
            <h3 className="text-lg font-semibold" style={{ color: theme.textPrimary }}>
              Màu sắc giao diện
            </h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.values(themes).map((t) => {
              const currentThemeColors = isDarkMode ? t.dark : t.light;
              return (
                <motion.button
                  key={t.id}
                  onClick={() => setTheme(t)}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    t.id === theme.id
                      ? 'border-white scale-105 shadow-lg'
                      : 'border-white/20 opacity-70 hover:opacity-100'
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${
                      t.id === 'romantic' ? (isDarkMode ? '#ff6b9d, #c44569' : '#ffb3d0, #ff8bb4') :
                      t.id === 'sunset' ? (isDarkMode ? '#ff9a8b, #ff6a88' : '#ffccbf, #ffa099') :
                      t.id === 'lavender' ? (isDarkMode ? '#b18cfe, #8b5cf6' : '#d4b3ff, #b896ff') :
                      isDarkMode ? '#ff758c, #ff7eb3' : '#ffb3c4, #ffc5d4'
                    })`,
                  }}
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                </motion.button>
              );
            })}
          </div>
        </Card>

        {/* Data Management */}
        <Card theme={theme} hover={false}>
          <div className="flex items-center gap-3 mb-4">
            <Shield size={20} className="text-pink-300" />
            <h3 className="text-lg font-semibold" style={{ color: theme.textPrimary }}>
              Quản lý dữ liệu
            </h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
              <div>
                <p className="text-sm font-semibold" style={{ color: theme.textPrimary }}>
                  Dung lượng sử dụng
                </p>
                <p className="text-xs" style={{ color: theme.textSecondary }}>
                  {calculateStorageUsage()} MB / 10 MB
                </p>
              </div>
              <div className="w-32 h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${theme.accent}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((parseFloat(calculateStorageUsage()) / 10) * 100, 100)}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            <Button
              onClick={handleExport}
              icon={Download}
              theme={theme}
              className="w-full"
            >
              Xuất dữ liệu (Backup)
            </Button>

            <label className="block">
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
              <Button
                as="div"
                icon={Upload}
                variant="secondary"
                theme={theme}
                className="w-full cursor-pointer"
              >
                Nhập dữ liệu (Restore)
              </Button>
            </label>

            <Button
              onClick={clearAllData}
              icon={Trash2}
              variant="secondary"
              theme={theme}
              className="w-full bg-red-500/20 hover:bg-red-500/30 border-red-500/50"
            >
              Xóa toàn bộ dữ liệu
            </Button>
          </div>
        </Card>

        {/* Info */}
        <Card theme={theme} hover={false}>
          <div className="flex items-center gap-3 mb-4">
            <Info size={20} className="text-pink-300" />
            <h3 className="text-lg font-semibold" style={{ color: theme.textPrimary }}>
              Thông tin
            </h3>
          </div>

          <div className="space-y-2 text-sm" style={{ color: theme.textSecondary }}>
            <p>📱 Version: 1.0.0</p>
            <p>💖 Made with love for Huệ</p>
            <p>⚡ 16 tính năng hoàn chỉnh</p>
            <p>🎨 4 themes × 2 modes (Dark/Light)</p>
            <p>💾 Tự động lưu + Export/Import</p>
            <p>🌓 Dark & Light mode</p>
            <p className="pt-2 border-t border-white/10">
              💡 Mẹo: Backup dữ liệu thường xuyên và dùng Dark mode để tiết kiệm pin!
            </p>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};
