// src/utils/dataManager.js
export const exportData = () => {
  try {
    const data = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      theme: localStorage.getItem('love-theme'),
      photos: localStorage.getItem('photos'),
      playlist: localStorage.getItem('playlist'),
      todos: localStorage.getItem('todos'),
      moods: localStorage.getItem('moods'),
      dateIdeas: localStorage.getItem('date-ideas'),
      bucketList: localStorage.getItem('bucket-list'),
      milestones: localStorage.getItem('milestones'),
      events: localStorage.getItem('calendar-events'),
      notes: localStorage.getItem('forget-me-not-notes'),
      questionAnswers: localStorage.getItem('question-answers'),
      challenges: localStorage.getItem('challenges'),
      myLanguage: localStorage.getItem('my-love-language'),
      herLanguage: localStorage.getItem('her-love-language'),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `love-album-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    return { success: true, message: 'Đã xuất dữ liệu thành công!' };
  } catch (error) {
    console.error('Export error:', error);
    return { success: false, message: 'Lỗi khi xuất dữ liệu!' };
  }
};

export const importData = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        // Verify data structure
        if (!data.version) {
          throw new Error('Invalid backup file');
        }

        // Restore data
        Object.keys(data).forEach(key => {
          if (key !== 'version' && key !== 'exportDate' && data[key]) {
            localStorage.setItem(
              key === 'theme' ? 'love-theme' :
              key === 'dateIdeas' ? 'date-ideas' :
              key === 'bucketList' ? 'bucket-list' :
              key === 'events' ? 'calendar-events' :
              key === 'notes' ? 'forget-me-not-notes' :
              key === 'questionAnswers' ? 'question-answers' :
              key === 'myLanguage' ? 'my-love-language' :
              key === 'herLanguage' ? 'her-love-language' :
              key,
              data[key]
            );
          }
        });

        resolve({ 
          success: true, 
          message: `Đã nhập dữ liệu thành công! (từ ${new Date(data.exportDate).toLocaleDateString('vi-VN')})` 
        });
      } catch (error) {
        console.error('Import error:', error);
        reject({ success: false, message: 'File backup không hợp lệ!' });
      }
    };

    reader.onerror = () => {
      reject({ success: false, message: 'Không thể đọc file!' });
    };

    reader.readAsText(file);
  });
};

export const clearAllData = () => {
  if (window.confirm('⚠️ Bạn có chắc muốn xóa TẤT CẢ dữ liệu? Hành động này không thể hoàn tác!')) {
    localStorage.clear();
    window.location.reload();
  }
};
