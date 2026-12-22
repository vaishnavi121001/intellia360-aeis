import { createContext, useContext, useEffect, useState } from 'react';

const GameContext = createContext(null);

const STORAGE_KEY = 'p2_speaking_game_v1';

const DEFAULT_STATE = {
  xp: 0,
  starsByLesson: {},
  completedLessons: [],
};

export function GameProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const addXp = (amount) => {
    setState((prev) => ({ ...prev, xp: prev.xp + amount }));
  };

  const completeLessonStage = (lessonId, stars = 3) => {
    setState((prev) => {
      const prevStars = prev.starsByLesson[lessonId] || 0;
      const nextStars = Math.max(prevStars, stars);
      const alreadyCompleted = prev.completedLessons.includes(lessonId);
      return {
        xp: prev.xp + (alreadyCompleted ? 10 : 50),
        starsByLesson: { ...prev.starsByLesson, [lessonId]: nextStars },
        completedLessons: alreadyCompleted
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId],
      };
    });
  };

  const totalStars = Object.values(state.starsByLesson).reduce((a, b) => a + b, 0);

  return (
    <GameContext.Provider
      value={{
        xp: state.xp,
        totalStars,
        starsByLesson: state.starsByLesson,
        completedLessons: state.completedLessons,
        addXp,
        completeLessonStage,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside GameProvider');
  }
  return ctx;
}
