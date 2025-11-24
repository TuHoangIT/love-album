// src/utils/errorHandler.js - NEW
export class AppError extends Error {
  constructor(message, code) {
    super(message);
    this.name = 'AppError';
    this.code = code;
  }
}

export const handleError = (error, fallback = 'Đã xảy ra lỗi!') => {
  console.error('Error:', error);
  
  if (error.code === 22 || error.name === 'QuotaExceededError') {
    return 'Bộ nhớ đã đầy! Vui lòng xóa bớt dữ liệu.';
  }
  
  if (error.name === 'NetworkError') {
    return 'Lỗi kết nối mạng!';
  }
  
  return error.message || fallback;
};

export const safeLocalStorage = {
  getItem: (key) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error(`Error reading ${key}:`, error);
      return null;
    }
  },
  
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      if (error.code === 22 || error.name === 'QuotaExceededError') {
        throw new AppError('Bộ nhớ đầy!', 'QUOTA_EXCEEDED');
      }
      throw error;
    }
  },
  
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key}:`, error);
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
};
