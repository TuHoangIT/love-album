// src/components/shared/Footer.jsx
import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Sparkles, 
  Github, 
  Facebook, 
  Instagram, 
  Mail, 
  Globe,
  MapPin,
  Coffee
} from 'lucide-react';

export const Footer = memo(({ theme, herName }) => {
  const socialLinks = [
    { 
      icon: Github, 
      label: 'GitHub', 
      url: 'https://github.com/tuhoang',
      color: 'hover:text-gray-400' 
    },
    { 
      icon: Facebook, 
      label: 'Facebook', 
      url: 'https://facebook.com',
      color: 'hover:text-blue-400' 
    },
    { 
      icon: Instagram, 
      label: 'Instagram', 
      url: 'https://instagram.com',
      color: 'hover:text-pink-400' 
    },
    { 
      icon: Mail, 
      label: 'Email', 
      url: 'mailto:tuhoang@example.com',
      color: 'hover:text-red-400' 
    },
  ];

  const quickLinks = [
    { label: 'Home', path: '#home' },
    { label: 'Album', path: '#album' },
    { label: 'Memories', path: '#memories' },
    { label: 'About', path: '#about' },
  ];

  return (
    <footer className="relative mt-auto border-t border-white/10 backdrop-blur-xl bg-black/20">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Hearts */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${20 + i * 20}%`,
              bottom: '100%',
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 0.5, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.8,
            }}
          >
            <Heart size={12} className="text-pink-300" fill="currentColor" />
          </motion.div>
        ))}

        {/* Gradient Overlay */}
        <motion.div
          className="absolute inset-0 opacity-5"
          style={{
            background: `linear-gradient(180deg, transparent, ${theme?.particle || 'rgba(255, 107, 157, 0.5)'})`,
          }}
          animate={{
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <Sparkles size={24} className="text-pink-400" />
              </motion.div>
              <h3 className="text-xl font-bold" style={{ color: theme?.textPrimary || '#ffe5f0' }}>
                Love Album
              </h3>
            </div>
            
            <p className="text-sm leading-relaxed" style={{ color: theme?.textSecondary || '#ffc2d9' }}>
              Album kỷ niệm lãng mạn được tạo với tình yêu dành cho em. 
              Mỗi khoảnh khắc đều là một kỷ niệm đáng nhớ.
            </p>

            <motion.div
              className="flex items-center gap-2 text-sm"
              style={{ color: theme?.textSecondary || '#ffc2d9' }}
              whileHover={{ x: 5 }}
            >
              <Heart size={16} className="text-pink-400" fill="currentColor" />
              <span>Made with love in Vietnam</span>
              <Heart size={16} className="text-pink-400" fill="currentColor" />
              <span>Design by Tú Hoàng</span>
            </motion.div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold mb-3" style={{ color: theme?.textPrimary || '#ffe5f0' }}>
              Liên kết nhanh
            </h3>
            
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <motion.li
                  key={idx}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a
                    href={link.path}
                    className="text-sm hover:text-pink-300 transition-colors flex items-center gap-2"
                    style={{ color: theme?.textSecondary || '#ffc2d9' }}
                  >
                    <span className="w-1 h-1 rounded-full bg-pink-400" />
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="pt-4 flex items-center gap-2 text-xs"
              style={{ color: theme?.textSecondary || '#ffc2d9' }}
              animate={{
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Coffee size={14} className="text-pink-400" />
              <span>Tạo với ☕ và 💖</span>
            </motion.div>
          </motion.div>

          {/* Column 3: Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold mb-3" style={{ color: theme?.textPrimary || '#ffe5f0' }}>
              Kết nối
            </h3>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 ${social.color} transition-all`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    title={social.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>

            {/* Contact Info */}
            <div className="space-y-2 pt-4">
              <motion.div
                className="flex items-center gap-2 text-sm"
                style={{ color: theme?.textSecondary || '#ffc2d9' }}
                whileHover={{ x: 5 }}
              >
                <Globe size={14} className="text-pink-400" />
                <span>www.lovealbum.com</span>
              </motion.div>
              
              <motion.div
                className="flex items-center gap-2 text-sm"
                style={{ color: theme?.textSecondary || '#ffc2d9' }}
                whileHover={{ x: 5 }}
              >
                <MapPin size={14} className="text-pink-400" />
                <span>Hồ Chí Minh, Việt Nam</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="w-full h-px mb-6"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme?.particle || 'rgba(255, 107, 157, 0.5)'}, transparent)`,
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <motion.p
            className="text-xs text-center md:text-left"
            style={{ color: theme?.textSecondary || '#ffc2d9' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            © 2025 Love Album • All Rights Reserved
          </motion.p>

          {/* Designer Credit */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Sparkles size={14} className="text-yellow-300" />
            
            <motion.span
              className="text-sm font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              style={{
                backgroundSize: '200% auto',
              }}
            >
              Tú Hoàng
            </motion.span>

            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Heart size={14} className="text-pink-400" fill="currentColor" />
            </motion.div>
            
            <Sparkles size={14} className="text-yellow-300" />
          </motion.div>

          {/* Version */}
          <motion.p
            className="text-xs"
            style={{ color: theme?.textSecondary || '#ffc2d9' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            v1.0.0
          </motion.p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

// ✅ IMPORTANT: Export default for compatibility
export default Footer;
