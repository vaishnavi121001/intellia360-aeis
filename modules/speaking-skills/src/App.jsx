import { useState } from 'react';
import { GameProvider } from './context/GameContext';
import { LESSONS_CONFIG } from './data/lessonsConfig';
import Header from './components/Header';
import WelcomePage from './pages/WelcomePage';
import AdventureHome from './pages/AdventureHome';
import LessonActivityShell from './components/game/LessonActivityShell';

export default function App() {
  const [currentView, setCurrentView] = useState('welcome'); // welcome | home | s01..s09
  const [soundEnabled, setSoundEnabled] = useState(true);

  const lessonIdx = LESSONS_CONFIG.findIndex((l) => l.id === currentView);
  const activeLesson = lessonIdx >= 0 ? LESSONS_CONFIG[lessonIdx] : null;
  const nextLesson =
    lessonIdx >= 0 && lessonIdx < LESSONS_CONFIG.length - 1
      ? LESSONS_CONFIG[lessonIdx + 1]
      : null;

  return (
    <GameProvider>
      <div className="app-shell">
        <Header
          currentPage={currentView === 'welcome' ? 'welcome' : 'adventure'}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          onGoHome={() => setCurrentView('home')}
        />

        {currentView === 'welcome' && (
          <WelcomePage onStartAdventure={() => setCurrentView('home')} />
        )}

        {currentView === 'home' && (
          <AdventureHome onSelectLesson={(id) => setCurrentView(id)} />
        )}

        {activeLesson && (
          <LessonActivityShell
            key={activeLesson.id}
            lesson={activeLesson}
            nextLesson={nextLesson}
            soundEnabled={soundEnabled}
            onGoHome={() => setCurrentView('home')}
            onGoToLesson={(id) => setCurrentView(id)}
          />
        )}
      </div>
    </GameProvider>
  );
}
