import React from 'react';

export const Input = ({ 
  value, 
  onChange, 
  placeholder, 
  type = "text",
  className = "",
  icon: Icon
}) => {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <Icon size={18} className="text-white/50" />
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full ${Icon ? 'pl-12' : 'pl-4'} pr-4 py-3 rounded-2xl bg-white/5 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-pink-400/60 transition-colors ${className}`}
      />
    </div>
  );
};

export const Textarea = ({ 
  value, 
  onChange, 
  placeholder, 
  rows = 3,
  className = ""
}) => {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className={`w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-pink-400/60 resize-none transition-colors ${className}`}
    />
  );
};
