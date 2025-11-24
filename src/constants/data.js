export const dailyQuestions = [
  "Kỷ niệm nào của tụi mình em nhớ nhất?",
  "Điều gì khiến em cảm thấy được yêu thương nhất?",
  "Nếu có thể quay lại 1 ngày, em chọn ngày nào?",
  "Món quà ý nghĩa nhất mà tụi mình từng tặng nhau là gì?",
  "Em thích nhất khi tụi mình cùng làm gì?",
  "Điều gì về mình khiến em cảm thấy đặc biệt?",
  "Nơi nào tụi mình đã đi mà em muốn quay lại nhất?",
  "Tương lai tụi mình, em mong điều gì nhất?",
  "Điều nhỏ nhặt nào mình làm khiến em vui?",
  "Khoảnh khắc nào em cảm thấy gần mình nhất?"
];

export const initialPhotos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=900",
    date: "08/2024",
    location: "Nơi gặp đầu tiên",
    caption: "Ngày đầu tiên bên nhau",
    tags: ["firstdate", "romantic"],
    favorite: true,
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=900",
    date: "09/2024",
    location: "Quán cà phê yêu thích",
    caption: "Buổi tối ấm áp",
    tags: ["coffee", "night"],
    favorite: true,
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900",
    date: "10/2024",
    location: "Công viên",
    caption: "Dạo chơi cùng nhau",
    tags: ["park", "walk"],
    favorite: false,
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900",
    date: "11/2024",
    location: "Rạp phim",
    caption: "Xem phim cùng nhau",
    tags: ["movie", "date"],
    favorite: true,
  },
];

export const initialDateIdeas = [
  { id: 1, title: "Picnic ở công viên", category: "romantic", budget: "low", done: false, rating: 0 },
  { id: 2, title: "Xem phim rạp", category: "classic", budget: "medium", done: false, rating: 0 },
  { id: 3, title: "Nấu ăn cùng nhau", category: "home", budget: "low", done: false, rating: 0 },
  { id: 4, title: "Du lịch cuối tuần", category: "adventure", budget: "high", done: false, rating: 0 },
  { id: 5, title: "Đi cafe và đọc sách", category: "chill", budget: "low", done: false, rating: 0 },
  { id: 6, title: "Chụp ảnh couple", category: "romantic", budget: "medium", done: false, rating: 0 },
  { id: 7, title: "Stargazing đêm", category: "romantic", budget: "free", done: false, rating: 0 },
  { id: 8, title: "Thử món ăn mới", category: "foodie", budget: "medium", done: false, rating: 0 },
  { id: 9, title: "Đi bộ dọc biển", category: "adventure", budget: "free", done: false, rating: 0 },
  { id: 10, title: "Game night tại nhà", category: "home", budget: "free", done: false, rating: 0 },
];

export const initialBucketList = [
  { id: 1, title: "Du lịch Đà Lạt", category: "travel", priority: "high", completed: false, completedDate: null },
  { id: 2, title: "Học nấu món em thích", category: "skill", priority: "medium", completed: false, completedDate: null },
  { id: 3, title: "Chụp bộ ảnh couple chuyên nghiệp", category: "memory", priority: "high", completed: false, completedDate: null },
];

export const loveLanguages = [
  { id: "words", name: "Words of Affirmation", desc: "Những lời nói yêu thương, khen ngợi", icon: "💬", questions: ["Tôi cảm thấy được yêu khi nghe lời khen", "Lời động viên rất quan trọng với tôi", "Tôi thích được nói 'Anh/Em yêu em/anh'"] },
  { id: "quality", name: "Quality Time", desc: "Dành thời gian chất lượng bên nhau", icon: "⏰", questions: ["Tôi thích khi được dành trọn thời gian bên nhau", "Việc cùng làm gì đó quan trọng hơn quà tặng", "Tôi cảm thấy gần gũi khi được trò chuyện"] },
  { id: "gifts", name: "Receiving Gifts", desc: "Nhận quà tặng có ý nghĩa", icon: "🎁", questions: ["Quà tặng là dấu hiệu tình yêu với tôi", "Tôi nhớ và trân trọng mọi món quà", "Quà không cần đắt, chỉ cần có tâm"] },
  { id: "acts", name: "Acts of Service", desc: "Hành động quan tâm chăm sóc", icon: "🤝", questions: ["Tôi thích khi được giúp đỡ việc nhà", "Hành động nói lên tất cả", "Tôi cảm động khi được quan tâm chu đáo"] },
  { id: "touch", name: "Physical Touch", desc: "Chạm vào, ôm, nắm tay", icon: "🤗", questions: ["Ôm và nắm tay khiến tôi yên tâm", "Tôi thích sự gần gũi về thể xác", "Chạm vào là cách tôi thể hiện tình cảm"] },
];

export const truthOrDareQuestions = {
  truth: [
    "Điều gì về mình mà em thích nhất?",
    "Khoảnh khắc nào em cảm thấy yêu mình nhiều nhất?",
    "Có điều gì em muốn thay đổi ở mình không?",
    "Em mơ ước gì cho tương lai của tụi mình?",
    "Kỷ niệm đặc biệt nhất với mình là gì?",
  ],
  dare: [
    "Hát 1 đoạn bài em thích cho mình nghe",
    "Kể 5 điều em yêu ở mình",
    "Gửi tin nhắn ngọt ngào cho mình",
    "Selfie cùng nhau với pose ngẫu nhiên",
    "Làm điều gì đó cute cho mình",
  ],
};

export const wouldYouRatherQuestions = [
  { option1: "Du lịch biển", option2: "Du lịch núi" },
  { option1: "Nấu ăn tại nhà", option2: "Đi ăn nhà hàng" },
  { option1: "Xem phim", option2: "Chơi game" },
  { option1: "Ngủ nướng cả ngày", option2: "Dậy sớm đi chơi" },
  { option1: "Mùa hè", option2: "Mùa đông" },
  { option1: "Thành phố", option2: "Nông thôn" },
];

export const moodOptions = [
  { emoji: "😊", label: "Vui vẻ", color: "from-yellow-400 to-orange-400" },
  { emoji: "🥰", label: "Yêu thương", color: "from-pink-400 to-red-400" },
  { emoji: "😴", label: "Mệt mỏi", color: "from-blue-400 to-indigo-400" },
  { emoji: "😢", label: "Buồn bã", color: "from-gray-400 to-slate-400" },
  { emoji: "😤", label: "Stress", color: "from-orange-500 to-red-500" },
  { emoji: "🤗", label: "Nhớ nhau", color: "from-purple-400 to-pink-400" },

];
// ... existing code ...

export const initialPlaylist = [
  { 
    id: 1, 
    title: "Perfect", 
    artist: "Ed Sheeran", 
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    memory: "Bài hát lãng mạn đầu tiên" 
  },
  { 
    id: 2, 
    title: "All of Me", 
    artist: "John Legend", 
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    memory: "Nhớ lần đầu nghe cùng nhau" 
  },
  { 
    id: 3, 
    title: "Our Song", 
    artist: "Tụi mình", 
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    memory: "Bài hát của hai đứa 💕" 
  },
];

