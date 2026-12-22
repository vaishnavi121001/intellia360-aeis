import React, { useEffect, useState } from 'react';
import HeaderNav from './components/HeaderNav.jsx';
import StageA_Welcome from './pages/StageA_Welcome.jsx';
import StageB_Objectives from './pages/StageB_Objectives.jsx';
import StageC_ConceptIntro from './pages/StageC_ConceptIntro.jsx';
import StageD_GuidedLessons from './pages/StageD_GuidedLessons.jsx';
import StageE_ExploreZone from './pages/StageE_ExploreZone.jsx';
import StageF_Practice from './pages/StageF_Practice.jsx';
import StageG_Games from './pages/StageG_Games.jsx';
import StageH_Assessment from './pages/StageH_Assessment.jsx';
import StageI_Results from './pages/StageI_Results.jsx';
import StageJ_Completion from './pages/StageJ_Completion.jsx';
import StageM_Missions from './pages/StageM_Missions.jsx';
import {
  STAGE_IDS,
  clearProgress,
  loadProgress,
  saveProgress,
} from './utils/storage.js';
import { stopAudio } from './utils/audio.js';

const PRELOAD_IMAGES = [
  './assets/images/welcome-owl-story.jpg',
  './assets/images/lesson-1.jpg',
  './assets/images/lesson-2.jpg',
  './assets/images/sg-merlion-icecream.jpg',
  './assets/images/sg-zoo-snacks.jpg',
  './assets/images/sg-jewel-muffin.jpg',
  './assets/images/sg-supertrees-tarts.jpg',
  './assets/images/sg-botanic-pancakes.jpg',
  './assets/images/sg-tiongbahru-kaya.jpg',
  './assets/images/sg-sentosa-chickenrice.jpg',
  './assets/images/sg-eastcoast-pizza.jpg',
  './assets/images/sg-flyer-picnic.jpg',
  './assets/images/sg-science-clubs.jpg',
  './assets/images/sg-river-email.jpg',
];

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [practiceSubId, setPracticeSubId] = useState(null);
  const [activeLessonSubId, setActiveLessonSubId] = useState(null);
  const [lessonResetKey, setLessonResetKey] = useState(0);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Pre-warm browser cache so lesson cards and story simulations render instantaneously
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

  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash.replace(/^#/, '');
      if (STAGE_IDS.includes(h)) {
        stopAudio();
        setProgress((prev) => ({
          ...prev,
          currentStage: h,
          visitedStages: Array.from(new Set([...(prev.visitedStages || []), h])),
        }));
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const goStage = (stageId, markPrevCompleted = false) => {
    stopAudio();
    if (typeof window !== 'undefined') {
      try {
        window.location.hash = stageId;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {}
    }
    setProgress((prev) => {
      const completed = new Set(prev.completedStages || []);
      if (markPrevCompleted && prev.currentStage) completed.add(prev.currentStage);
      const visited = new Set(prev.visitedStages || []);
      visited.add(stageId);
      return {
        ...prev,
        currentStage: stageId,
        completedStages: Array.from(completed),
        visitedStages: Array.from(visited),
      };
    });
  };

  const openLessonsDashboard = (subId = null) => {
    setActiveLessonSubId(subId);
    setLessonResetKey((k) => k + 1);
    goStage('lessons', false);
  };

  const handleBack = () => {
    if (progress.currentStage === 'lessons' && activeLessonSubId) {
      setActiveLessonSubId(null);
      setLessonResetKey((k) => k + 1);
      return;
    }
    if (progress.currentStage === 'results') {
      goStage('assessment', false);
      return;
    }
    if (progress.currentStage === 'completion') {
      goStage('results', false);
      return;
    }
    goStage('welcome', false);
  };

  const handleToggleMute = () => {
    setProgress((prev) => {
      const nextMuted = !prev.audioMuted;
      if (nextMuted) stopAudio();
      return { ...prev, audioMuted: nextMuted };
    });
  };

  const handleCompleteLesson = (lessonId) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: Array.from(new Set([...(prev.completedLessons || []), lessonId])),
    }));
  };

  const handleSaveLessonAssessment = (subtopicId, result) => {
    setProgress((prev) => ({
      ...prev,
      lessonAssessments: {
        ...(prev.lessonAssessments || {}),
        [subtopicId]: result,
      },
    }));
  };

  const handleCompleteExplore = (activityId) => {
    setProgress((prev) => ({
      ...prev,
      completedExplore: Array.from(new Set([...(prev.completedExplore || []), activityId])),
    }));
  };

  const handleMarkPracticeSolved = (subtopicId, questionId) => {
    setProgress((prev) => ({
      ...prev,
      practiceSolved: {
        ...(prev.practiceSolved || {}),
        [subtopicId]: {
          ...((prev.practiceSolved || {})[subtopicId] || {}),
          [questionId]: true,
        },
      },
    }));
  };

  const handleCompleteGame = (gameId) => {
    setProgress((prev) => ({
      ...prev,
      gamesCompleted: Array.from(new Set([...(prev.gamesCompleted || []), gameId])),
    }));
  };

  const handleFinishAssessment = (scored) => {
    setProgress((prev) => ({
      ...prev,
      assessmentScore: scored,
      completedStages: Array.from(new Set([...(prev.completedStages || []), 'assessment'])),
      visitedStages: Array.from(new Set([...(prev.visitedStages || []), 'results'])),
      currentStage: 'results',
    }));
    if (typeof window !== 'undefined') {
      try { window.location.hash = 'results'; } catch {}
    }
  };

  const handleResetProgress = () => {
    stopAudio();
    const fresh = clearProgress();
    setProgress(fresh);
    setActiveLessonSubId(null);
    if (typeof window !== 'undefined') {
      try { window.location.hash = 'welcome'; } catch {}
    }
  };

  const muted = Boolean(progress.audioMuted);

  return (
    <div className="aeis-shell">
      <HeaderNav
        currentStage={progress.currentStage}
        onSelectStage={(id) => {
          if (id === 'practice') setPracticeSubId(null);
          goStage(id, false);
        }}
        onGoAllLessons={() => openLessonsDashboard(null)}
        onBack={handleBack}
        onGoHome={() => goStage('welcome', false)}
        audioMuted={muted}
        onToggleMute={handleToggleMute}
      />

      <main className="aeis-main">
        <div className="container-page">
          {progress.currentStage === 'welcome' && (
            <StageA_Welcome
              completedCount={(progress.completedStages || []).length}
              completedLessonsCount={(progress.completedLessons || []).length}
              muted={muted}
              onStart={() => openLessonsDashboard(null)}
              onOpenTopic={(subId) => openLessonsDashboard(subId)}
              onResetProgress={handleResetProgress}
            />
          )}

          {progress.currentStage === 'objectives' && (
            <StageB_Objectives muted={muted} onNext={() => openLessonsDashboard(null)} />
          )}

          {progress.currentStage === 'concept' && (
            <StageC_ConceptIntro muted={muted} onNext={() => openLessonsDashboard(null)} />
          )}

          {progress.currentStage === 'lessons' && (
            <StageD_GuidedLessons
              key={lessonResetKey}
              initialSubtopicId={activeLessonSubId}
              completedLessons={progress.completedLessons}
              lessonAssessments={progress.lessonAssessments || {}}
              practiceSolved={progress.practiceSolved}
              muted={muted}
              onSelectLesson={(subId) => setActiveLessonSubId(subId)}
              onCompleteLesson={handleCompleteLesson}
              onSaveLessonAssessment={handleSaveLessonAssessment}
              onMarkPracticeSolved={handleMarkPracticeSolved}
              onOpenGames={() => goStage('games', false)}
              onOpenExplore={() => goStage('explore', false)}
              onOpenMockExam={() => goStage('assessment', false)}
              onNextStage={() => goStage('assessment', true)}
            />
          )}

          {progress.currentStage === 'explore' && (
            <StageE_ExploreZone
              completedExplore={progress.completedExplore}
              muted={muted}
              onCompleteActivity={handleCompleteExplore}
              onNextStage={() => goStage('games', true)}
            />
          )}

          {progress.currentStage === 'missions' && (
            <StageM_Missions onExit={() => goStage('welcome', false)} />
          )}

          {progress.currentStage === 'practice' && (
            <StageF_Practice
              initialSubtopicId={practiceSubId}
              practiceSolved={progress.practiceSolved}
              muted={muted}
              onMarkSolved={handleMarkPracticeSolved}
              onNextStage={() => goStage('assessment', true)}
            />
          )}

          {progress.currentStage === 'games' && (
            <StageG_Games
              gamesCompleted={progress.gamesCompleted}
              muted={muted}
              onCompleteGame={handleCompleteGame}
              onNextStage={() => goStage('assessment', true)}
            />
          )}

          {progress.currentStage === 'assessment' && (
            <StageH_Assessment muted={muted} onFinishAssessment={handleFinishAssessment} />
          )}

          {progress.currentStage === 'results' && (
            <StageI_Results
              assessmentScore={progress.assessmentScore}
              onRetryAssessment={() => goStage('assessment', false)}
              onReviewLessons={() => openLessonsDashboard(null)}
              onGoCompletion={() => goStage('completion', true)}
            />
          )}

          {progress.currentStage === 'completion' && (
            <StageJ_Completion
              assessmentScore={progress.assessmentScore}
              completedLessons={progress.completedLessons}
              practiceSolved={progress.practiceSolved}
              muted={muted}
              onPlayAgain={handleResetProgress}
            />
          )}
        </div>
      </main>

      <footer className="aeis-footer">
        Intellia360 Primary 2 English · AEIS PREPARATION (Standalone Practice Module).
        <br />
        Progress stays safely in your browser only — no sign-in or personal data is collected.
      </footer>
    </div>
  );
}
