import React, { useState, useEffect, Suspense, lazy, useMemo, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { themes, ANNIVERSARY, BIRTHDAY_MONTH, BIRTHDAY_DAY, HER_NAME } from './constants/themes';
import { 
  dailyQuestions, 
  initialPhotos, 
  initialDateIdeas, 
  initialBucketList,
  loveLanguages,
  truthOrDareQuestions,
  wouldYouRatherQuestions,
  moodOptions,
  initialPlaylist
} from './constants/data';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useThemeMode } from './hooks/useThemeMode';
import { useDateCalculations } from './hooks/useDateCalculations';
import { FloatingHearts } from './components/shared/FloatingHearts';
import { HeartClock } from './components/shared/HeartClock';
import { StatsBadge } from './components/shared/StatsBadge';
import { BottomNav } from './components/shared/BottomNav';
import { MusicPlayer } from './components/shared/MusicPlayer';
import { QuickActions } from './components/shared/QuickActions';
import { Confetti } from './components/shared/Confetti';
import { Footer } from './components/shared/Footer'; // ✅ IMPORT FOOTER
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

// Lazy load pages
const HomePage = lazy(() => import('./features/home/HomePage').then(m => ({ default: m.HomePage })));
const DailyQuestionsPage = lazy(() => import('./features/daily-questions/DailyQuestionsPage').then(m => ({ default: m.DailyQuestionsPage })));
const DateIdeasPage = lazy(() => import('./features/date-ideas/DateIdeasPage').then(m => ({ default: m.DateIdeasPage })));
const BucketListPage = lazy(() => import('./features/bucket-list/BucketListPage').then(m => ({ default: m.BucketListPage })));
const LoveLanguagesPage = lazy(() => import('./features/love-languages/LoveLanguagesPage').then(m => ({ default: m.LoveLanguagesPage })));
const ForgetMeNotPage = lazy(() => import('./features/forget-me-not/ForgetMeNotPage').then(m => ({ default: m.ForgetMeNotPage })));
const MilestonesPage = lazy(() => import('./features/milestones/MilestonesPage').then(m => ({ default: m.MilestonesPage })));
const CalendarPage = lazy(() => import('./features/calendar/CalendarPage').then(m => ({ default: m.CalendarPage })));
const MoodTrackerPage = lazy(() => import('./features/mood-tracker/MoodTrackerPage').then(m => ({ default: m.MoodTrackerPage })));
const TodoPage = lazy(() => import('./features/todo/TodoPage').then(m => ({ default: m.TodoPage })));
const GalleryPage = lazy(() => import('./features/gallery/GalleryPage').then(m => ({ default: m.GalleryPage })));
const GamesPage = lazy(() => import('./features/games/GamesPage').then(m => ({ default: m.GamesPage })));
const MusicPage = lazy(() => import('./features/music/MusicPage').then(m => ({ default: m.MusicPage })));
const StatsPage = lazy(() => import('./features/stats/StatsPage').then(m => ({ default: m.StatsPage })));
const ChallengesPage = lazy(() => import('./features/challenges/ChallengesPage').then(m => ({ default: m.ChallengesPage })));
const SettingsPage = lazy(() => import('./features/settings/SettingsPage').then(m => ({ default: m.SettingsPage })));

function App() {
  const [page, setPage] = useState('home');
  const [themeId, setThemeId] = useLocalStorage('love-theme-id', 'romantic');
  const { isDarkMode, toggleThemeMode } = useThemeMode();
  const [isLoading, setIsLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  const theme = useMemo(() => {
    const currentTheme = themes[themeId] || themes['romantic'];
    const themeMode = currentTheme[isDarkMode ? 'dark' : 'light'] || currentTheme.dark;
    return { ...themeMode, id: themeId };
  }, [themeId, isDarkMode]);

  const setTheme = useCallback((newTheme) => {
    setThemeId(newTheme.id);
  }, [setThemeId]);

  const { daysTogether, daysToBirthday, monthsTogether, yearsTogether } = 
    useDateCalculations(ANNIVERSARY, BIRTHDAY_MONTH, BIRTHDAY_DAY);

  const [questionAnswers, setQuestionAnswers] = useLocalStorage('question-answers', []);
  const [dateIdeas, setDateIdeas] = useLocalStorage('date-ideas', initialDateIdeas);
  const [bucketList, setBucketList] = useLocalStorage('bucket-list', initialBucketList);
  const [myLanguage, setMyLanguage] = useLocalStorage('my-love-language', null);
  const [herLanguage, setHerLanguage] = useLocalStorage('her-love-language', null);
  const [notes, setNotes] = useLocalStorage('forget-me-not-notes', {});
  const [milestones, setMilestones] = useLocalStorage('milestones', [
    { id: 1, title: "Lần đầu gặp nhau", date: ANNIVERSARY, emoji: "👋", unlocked: true },
    { id: 2, title: "100 ngày yêu", date: null, emoji: "💯", unlocked: false },
    { id: 3, title: "1 năm bên nhau", date: null, emoji: "🎉", unlocked: false },
    { id: 4, title: "Lần đầu đi du lịch", date: null, emoji: "✈️", unlocked: false },
  ]);
  const [events, setEvents] = useLocalStorage('calendar-events', [
    { id: 1, title: `Sinh nhật ${HER_NAME}`, date: `2026-${BIRTHDAY_MONTH.toString().padStart(2, '0')}-${BIRTHDAY_DAY.toString().padStart(2, '0')}`, type: "birthday", reminder: true },
    { id: 2, title: "Kỷ niệm 1 năm", date: "2025-08-01", type: "anniversary", reminder: true },
  ]);
  const [moods, setMoods] = useLocalStorage('moods', []);
  const [todos, setTodos] = useLocalStorage('todos', [
    { id: 1, text: "Đi ăn món em bé thích nhất", done: false },
    { id: 2, text: "Xem một bộ phim ôm nhau từ đầu đến cuối", done: false },
    { id: 3, text: "Đi du lịch một nơi mới chỉ có hai đứa", done: false },
  ]);
  const [photos, setPhotos] = useLocalStorage('photos', initialPhotos);
  const [playlist, setPlaylist] = useLocalStorage('playlist', initialPlaylist);
  const [challenges, setChallenges] = useLocalStorage('challenges', [
    { id: 1, title: "Selfie ở nơi đặc biệt", week: 1, completed: false, photo: null },
    { id: 2, title: "Recreate bức ảnh cũ", week: 2, completed: false, photo: null },
    { id: 3, title: "Sunset together", week: 3, completed: false, photo: null },
    { id: 4, title: "Ảnh hành động cute", week: 4, completed: false, photo: null },
  ]);

  const totalPhotos = photos.length;
  const favoriteCount = photos.filter(p => p.favorite).length;
  const locationCount = new Set(photos.map(p => p.location)).size;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.classList.remove('preload');
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.add('preload');
  }, []);

  useEffect(() => {
    setMilestones(prev => {
      let hasNewUnlock = false;
      const updated = prev.map(m => {
        if (m.title === "100 ngày yêu" && daysTogether >= 100 && !m.unlocked) {
          hasNewUnlock = true;
          return { ...m, unlocked: true, date: new Date().toISOString().split('T')[0] };
        }
        if (m.title === "1 năm bên nhau" && daysTogether >= 365 && !m.unlocked) {
          hasNewUnlock = true;
          return { ...m, unlocked: true, date: new Date().toISOString().split('T')[0] };
        }
        return m;
      });
      if (hasNewUnlock) setShowConfetti(true);
      return updated;
    });
  }, [daysTogether, setMilestones]);

  const renderPage = () => {
    const pageProps = { theme, herName: HER_NAME, daysTogether, monthsTogether, yearsTogether, daysToBirthday };
    const pages = {
      home: <HomePage {...pageProps} />,
      questions: <DailyQuestionsPage questions={dailyQuestions} questionAnswers={questionAnswers} setQuestionAnswers={setQuestionAnswers} {...pageProps} />,
      dates: <DateIdeasPage dateIdeas={dateIdeas} setDateIdeas={setDateIdeas} {...pageProps} />,
      bucket: <BucketListPage bucketList={bucketList} setBucketList={setBucketList} {...pageProps} />,
      'love-lang': <LoveLanguagesPage loveLanguages={loveLanguages} myLanguage={myLanguage} setMyLanguage={setMyLanguage} herLanguage={herLanguage} setHerLanguage={setHerLanguage} {...pageProps} />,
      notes: <ForgetMeNotPage notes={notes} setNotes={setNotes} {...pageProps} />,
      milestones: <MilestonesPage milestones={milestones} setMilestones={setMilestones} {...pageProps} />,
      calendar: <CalendarPage events={events} setEvents={setEvents} {...pageProps} />,
      mood: <MoodTrackerPage moods={moods} setMoods={setMoods} moodOptions={moodOptions} {...pageProps} />,
      todo: <TodoPage todos={todos} setTodos={setTodos} {...pageProps} />,
      gallery: <GalleryPage photos={photos} setPhotos={setPhotos} {...pageProps} />,
      games: <GamesPage truthOrDareQuestions={truthOrDareQuestions} wouldYouRatherQuestions={wouldYouRatherQuestions} {...pageProps} />,
      music: <MusicPage playlist={playlist} setPlaylist={setPlaylist} {...pageProps} />,
      stats: <StatsPage photos={photos} dateIdeas={dateIdeas} todos={todos} moods={moods} bucketList={bucketList} {...pageProps} />,
      challenges: <ChallengesPage challenges={challenges} setChallenges={setChallenges} {...pageProps} />,
      settings: <SettingsPage theme={theme} themes={themes} setTheme={setTheme} isDarkMode={isDarkMode} toggleThemeMode={toggleThemeMode} />,
    };
    return pages[page] || pages.home;
  };

  if (isLoading) return <LoadingSpinner theme={theme} />;

  return (
    <ErrorBoundary>
      <div className={`min-h-screen flex flex-col bg-gradient-to-br ${theme.bg} text-white relative overflow-x-hidden transition-colors duration-500`}>
        <FloatingHearts theme={theme} />
        <HeartClock theme={theme} herName={HER_NAME} />
        <StatsBadge totalPhotos={totalPhotos} favoriteCount={favoriteCount} locationCount={locationCount} daysToBirthday={daysToBirthday} herName={HER_NAME} />
        <MusicPlayer playlist={playlist} theme={theme} />
        <QuickActions setPage={setPage} theme={theme} />
        <Confetti show={showConfetti} onComplete={() => setShowConfetti(false)} />
        
        <div className="flex-1">
          <Suspense fallback={<LoadingSpinner theme={theme} />}>
            <AnimatePresence mode="wait">
              {renderPage()}
            </AnimatePresence>
          </Suspense>
        </div>

        {/* ✅ FOOTER COMPONENT */}
        <Footer theme={theme} herName={HER_NAME} />

        <BottomNav page={page} setPage={setPage} currentTheme={{ ...theme, id: themeId }} setTheme={setTheme} themes={Object.values(themes)} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
