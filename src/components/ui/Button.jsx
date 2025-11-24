import React from 'react';
import { motion } from 'framer-motion';
import { buttonVariants } from '../../constants/animations';

export const Button = ({ 
  children, 
  onClick, 
  variant = "primary", 
  size = "md",
  icon: Icon,
  className = "",
  disabled = false,
  theme
}) => {
  const baseClasses = "rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all";
  
  const variantClasses = {
    primary: `bg-gradient-to-r ${theme?.accent || 'from-pink-500 to-purple-500'} text-white shadow-lg`,
    secondary: "bg-white/10 text-white border border-white/20 hover:bg-white/20",
    ghost: "bg-transparent text-white hover:bg-white/10",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      variants={buttonVariants}
      initial="rest"
      whileHover={!disabled ? "hover" : undefined}
      whileTap={!disabled ? "tap" : undefined}
    >
      {Icon && <Icon size={size === "sm" ? 16 : size === "md" ? 18 : 20} />}
      {children}
    </motion.button>
  );
};
