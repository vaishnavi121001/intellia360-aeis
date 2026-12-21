import { useCallback, useEffect, useState } from 'react';
import {
  clearProgress,
  getLessonProgress,
  loadProgress,
  saveProgress,
} from '../utils/storage.js';
import { stopAllAudio } from '../utils/audioCache.js';

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const setView = useCallback((view, activeLessonId = null) => {
    stopAllAudio();
    if (typeof window !== 'undefined') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Ignore
      }
    }
    setProgress((prev) => ({
      ...prev,
      view,
      activeLessonId: activeLessonId !== undefined ? activeLessonId : prev.activeLessonId,
    }));
  }, []);

  const openLesson = useCallback((lessonId, targetPhase = null) => {
    stopAllAudio();
    if (typeof window !== 'undefined') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Ignore
      }
    }
    setProgress((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      const nextPhase = targetPhase || lp.currentPhase || 'introduction';
      const nextStatus = lp.status === 'not_started' ? 'in_progress' : lp.status;

      return {
        ...prev,
        view: 'lesson',
        activeLessonId: lessonId,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...lp,
            status: nextStatus,
            currentPhase: nextPhase,
          },
        },
      };
    });
  }, []);

  const goLessonPhase = useCallback((lessonId, phaseId, markPhaseComplete = null) => {
    stopAllAudio();
    if (typeof window !== 'undefined') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Ignore
      }
    }
    setProgress((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      const completed = new Set(lp.completedPhases || []);
      if (markPhaseComplete) completed.add(markPhaseComplete);

      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...lp,
            status: lp.status === 'completed' ? 'completed' : 'in_progress',
            currentPhase: phaseId,
            completedPhases: Array.from(completed),
          },
        },
      };
    });
  }, []);

  const markIntroDone = useCallback((lessonId) => {
    setProgress((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      const completed = new Set(lp.completedPhases || []);
      completed.add('introduction');
      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...lp,
            status: lp.status === 'not_started' ? 'in_progress' : lp.status,
            introDone: true,
            completedPhases: Array.from(completed),
          },
        },
      };
    });
  }, []);

  const markStoryDone = useCallback((lessonId) => {
    setProgress((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      const completed = new Set(lp.completedPhases || []);
      completed.add('story');
      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...lp,
            status: lp.status === 'not_started' ? 'in_progress' : lp.status,
            storyDone: true,
            completedPhases: Array.from(completed),
          },
        },
      };
    });
  }, []);

  const markActivitySolved = useCallback((lessonId, activityId, totalInLesson = 5) => {
    setProgress((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      const nextSolved = { ...(lp.practiceSolved || {}), [activityId]: true };
      const solvedCount = Object.keys(nextSolved).length;
      const allPracticeDone = solvedCount >= totalInLesson;
      const completed = new Set(lp.completedPhases || []);
      if (allPracticeDone) completed.add('practice');

      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...lp,
            status: allPracticeDone ? 'completed' : 'in_progress',
            practiceSolved: nextSolved,
            completedPhases: Array.from(completed),
            badgeEarned: lp.badgeEarned || allPracticeDone,
          },
        },
      };
    });
  }, []);

  const toggleMute = useCallback(() => {
    setProgress((prev) => {
      const nextMuted = !prev.audioMuted;
      if (nextMuted) stopAllAudio();
      return { ...prev, audioMuted: nextMuted };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    stopAllAudio();
    const fresh = clearProgress();
    setProgress(fresh);
  }, []);

  return {
    progress,
    setView,
    openLesson,
    goLessonPhase,
    markIntroDone,
    markStoryDone,
    markActivitySolved,
    toggleMute,
    resetAllProgress,
  };
}
