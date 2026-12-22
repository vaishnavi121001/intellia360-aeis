import React, { useEffect } from 'react';
import Navigation from './components/Navigation/Navigation.jsx';
import Welcome from './pages/Welcome/Welcome.jsx';
import Objectives from './pages/Objectives/Objectives.jsx';
import LessonSelection from './pages/LessonSelection/LessonSelection.jsx';
import LessonPlayer from './pages/LessonPlayer/LessonPlayer.jsx';
import Results from './pages/Results/Results.jsx';
import Missions from './pages/Missions/Missions.jsx';
import { LESSONS } from './data/lessons.js';
import { useProgress } from './hooks/useProgress.js';
import { getLessonProgress } from './utils/storage.js';
import { markAudioUnlocked } from './utils/audioCache.js';

const PRELOAD_IMAGES = [
  './images/welcome-owl-listening.jpg',
  './images/lesson-01.jpg',
  './images/lesson-02.jpg',
  './images/lesson-03.jpg',
  './images/lesson-04.jpg',
  './images/lesson-05.jpg',
  './images/lesson-06.jpg',
  './images/lesson-07.jpg',
  './images/lesson-08.jpg',
];

export default function App() {
  const {
    progress,
    setView,
    openLesson,
    goLessonPhase,
    markIntroDone,
    markStoryDone,
    markActivitySolved,
    toggleMute,
    resetAllProgress,
  } = useProgress();

  // Pre-warm image cache so 3D lesson cards and story views render instantly
  useEffect(() => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') return;
    const id = window.setTimeout(() => {
      PRELOAD_IMAGES.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }, 150);
    return () => window.clearTimeout(id);
  }, []);

  // Unlock automatic narration cleanly after the student's first interaction
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const unlock = () => markAudioUnlocked();
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const muted = Boolean(progress.audioMuted);
  const activeLesson = LESSONS.find((l) => l.id === progress.activeLessonId) || LESSONS[0];
  const activeLessonProgress = getLessonProgress(progress, activeLesson.id);
  const completedCount = LESSONS.filter(
    (l) => getLessonProgress(progress, l.id).status === 'completed'
  ).length;

  const handleBack = () => {
    if (progress.view === 'lesson' || progress.view === 'results') {
      setView('dashboard', null);
      return;
    }
    setView('welcome', null);
  };

  return (
    <div className="aeis-shell">
      <Navigation
        view={progress.view}
        activeLessonCode={progress.view === 'lesson' ? activeLesson.code : ''}
        audioMuted={muted}
        onToggleMute={toggleMute}
        onGoWelcome={() => setView('welcome', null)}
        onGoObjectives={() => setView('objectives', null)}
        onGoLessons={() => setView('dashboard', null)}
        onGoRewards={() => setView('results', null)}
        onGoMissions={() => setView('missions', null)}
        onBack={handleBack}
        completedCount={completedCount}
      />

      <main className="aeis-main">
        <div className="container-page">
          {progress.view === 'welcome' && (
            <Welcome
              progress={progress}
              muted={muted}
              onStart={() => setView('dashboard', null)}
              onOpenLesson={(lessonId) => openLesson(lessonId)}
              onResetProgress={resetAllProgress}
            />
          )}

          {progress.view === 'objectives' && (
            <Objectives
              muted={muted}
              onOpenLessons={() => setView('dashboard', null)}
            />
          )}

          {progress.view === 'dashboard' && (
            <LessonSelection
              progress={progress}
              muted={muted}
              onOpenLesson={(lessonId) => openLesson(lessonId)}
              onOpenRewards={() => setView('results', null)}
              onResetProgress={resetAllProgress}
            />
          )}

          {progress.view === 'lesson' && (
            <LessonPlayer
              lesson={activeLesson}
              lessonProgress={activeLessonProgress}
              muted={muted}
              onGoPhase={goLessonPhase}
              onMarkIntroDone={markIntroDone}
              onMarkStoryDone={markStoryDone}
              onMarkActivitySolved={markActivitySolved}
              onBackToLessons={() => setView('dashboard', null)}
              onOpenRewards={() => setView('results', null)}
            />
          )}

          {progress.view === 'missions' && (
            <Missions onExit={() => setView('welcome', null)} />
          )}

          {progress.view === 'results' && (
            <Results
              progress={progress}
              muted={muted}
              onOpenLesson={(lessonId) => openLesson(lessonId)}
              onBackToLessons={() => setView('dashboard', null)}
              onResetProgress={resetAllProgress}
            />
          )}
        </div>
      </main>
    </div>
  );
}
