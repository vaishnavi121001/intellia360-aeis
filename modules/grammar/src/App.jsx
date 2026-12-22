import { useEffect, useMemo, useRef, useState } from 'react';
import { STAGES } from './data/moduleMeta';
import { ASSESSMENT_ITEMS } from './data/assessmentData';
import { STAGE_AUDIO } from './data/audioManifest';
import { Header } from './components/Header';
import { FooterBar } from './components/FooterBar';
import { ConfirmModal } from './components/ConfirmModal';
import { WelcomePage } from './pages/WelcomePage';
import { LessonsPage } from './pages/LessonsPage';
import { PracticePage } from './pages/PracticePage';
import { QuizPage } from './pages/QuizPage';
import { ResultsPage } from './pages/ResultsPage';
import { FinishPage } from './pages/FinishPage';
import { MissionsPage } from './pages/MissionsPage';
import { buildShuffledOptionsMap, createEmptyAnswersMap, scoreAssessment } from './utils/quizLogic';
import { loadProgress, resetProgress, saveProgress } from './utils/storage';
import { playNarration, playSound, stopNarration } from './utils/sound';

function stageFromHash() {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace('#', '').trim().toLowerCase();
  const hit = STAGES.find((s) => s.hash === raw || s.id === raw);
  return hit ? hit.id : null;
}

export default function App() {
  const initial = useMemo(() => loadProgress(), []);
  const initialHash = useMemo(() => stageFromHash(), []);
  const interactedRef = useRef(false);

  const [stage, setStage] = useState(initialHash || 'welcome');
  const [maxStageIndex, setMaxStageIndex] = useState(initial.maxStageIndex || 0);
  const [soundEnabled, setSoundEnabled] = useState(initial.soundEnabled);
  const [completedLessons, setCompletedLessons] = useState(initial.completedLessons);
  const [solvedPracticeIds, setSolvedPracticeIds] = useState(initial.solvedPracticeIds);
  const [bestScore, setBestScore] = useState(initial.bestScore);

  // null = show 3-column Lesson Cards grid; number = open specific lesson
  const [selectedLessonIdx, setSelectedLessonIdx] = useState(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState(createEmptyAnswersMap);
  const [quizShuffled, setQuizShuffled] = useState(() => buildShuffledOptionsMap(ASSESSMENT_ITEMS));
  const [lastResult, setLastResult] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const currentIdx = STAGES.findIndex((s) => s.id === stage);

  useEffect(() => {
    const obj = STAGES.find((s) => s.id === stage);
    if (obj && typeof window !== 'undefined') {
      const target = `#${obj.hash}`;
      if (window.location.hash !== target) window.history.replaceState(null, '', target);
    }
    saveProgress({ stage, maxStageIndex, completedLessons, solvedPracticeIds, bestScore, soundEnabled });
  }, [stage, maxStageIndex, completedLessons, solvedPracticeIds, bestScore, soundEnabled]);

  useEffect(() => {
    stopNarration();
    if (interactedRef.current && soundEnabled && STAGE_AUDIO[stage]) {
      playNarration(STAGE_AUDIO[stage].file, soundEnabled);
    }
    return () => stopNarration();
  }, [stage, soundEnabled]);

  const go = (targetId) => {
    const idx = STAGES.findIndex((s) => s.id === targetId);
    if (idx === -1) return;
    interactedRef.current = true;
    stopNarration();
    playSound('tap', soundEnabled);
    if (targetId === 'lessons' && stage !== 'lessons') {
      setSelectedLessonIdx(null);
    }
    setStage(targetId);
    setMaxStageIndex((prev) => Math.max(prev, idx));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSound = () => {
    interactedRef.current = true;
    setSoundEnabled((prev) => {
      const next = !prev;
      if (!next) stopNarration();
      else playSound('tap', true);
      return next;
    });
  };

  const finishQuiz = () => {
    stopNarration();
    const res = scoreAssessment(ASSESSMENT_ITEMS, quizAnswers);
    setLastResult(res);
    if (bestScore === null || res.correct > bestScore) setBestScore(res.correct);
    playSound(res.correct >= 9 ? 'celebrate' : 'correct', soundEnabled);
    go('results');
  };

  const retryQuiz = () => {
    stopNarration();
    setQuizAnswers(createEmptyAnswersMap());
    setQuizShuffled(buildShuffledOptionsMap(ASSESSMENT_ITEMS));
    setQuizIndex(0);
    setLastResult(null);
    go('quiz');
  };

  const confirmReset = () => {
    stopNarration();
    const cleared = resetProgress(false);
    setStage('welcome');
    setMaxStageIndex(0);
    setCompletedLessons(cleared.completedLessons);
    setSolvedPracticeIds(cleared.solvedPracticeIds);
    setBestScore(null);
    setSelectedLessonIdx(null);
    setQuizIndex(0);
    setQuizAnswers(createEmptyAnswersMap());
    setQuizShuffled(buildShuffledOptionsMap(ASSESSMENT_ITEMS));
    setLastResult(null);
    setConfirmOpen(false);
  };

  const result = lastResult || scoreAssessment(ASSESSMENT_ITEMS, quizAnswers);

  const footer = (() => {
    switch (stage) {
      case 'finish':
        return { hintText: 'Grammar Explorer Complete', primaryLabel: 'Back to Home', onPrimary: () => go('welcome') };
      default:
        return null;
    }
  })();

  return (
    <div className="app-shell">
      <Header
        stage={stage}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onBack={() => (stage === 'lessons' && selectedLessonIdx !== null ? setSelectedLessonIdx(null) : currentIdx > 0 && go(STAGES[currentIdx - 1].id))}
        onHome={() => go('welcome')}
        onGo={go}
      />

      <main className="stage-main">
        {stage === 'welcome' ? (
          <WelcomePage
            soundEnabled={soundEnabled}
            hasSavedProgress={completedLessons.length > 0 || solvedPracticeIds.length > 0}
            onStart={() => go('lessons')}
            onReset={() => setConfirmOpen(true)}
          />
        ) : null}

        {stage === 'lessons' ? (
          <LessonsPage
            soundEnabled={soundEnabled}
            selectedLessonIdx={selectedLessonIdx}
            onSelectLessonIdx={setSelectedLessonIdx}
            completedLessons={completedLessons}
            solvedPracticeIds={solvedPracticeIds}
            onLessonComplete={(id) => setCompletedLessons((prev) => (prev.includes(id) ? prev : [...prev, id]))}
            onOpenPractice={() => go('practice')}
            onOpenQuiz={() => go('quiz')}
          />
        ) : null}

        {stage === 'missions' ? (
          <MissionsPage onExit={() => go('welcome')} />
        ) : null}

        {stage === 'practice' ? (
          <PracticePage
            soundEnabled={soundEnabled}
            solvedPracticeIds={solvedPracticeIds}
            onPracticeSolved={(id) => setSolvedPracticeIds((prev) => (prev.includes(id) ? prev : [...prev, id]))}
            onOpenQuiz={() => go('quiz')}
          />
        ) : null}

        {stage === 'quiz' ? (
          <QuizPage
            soundEnabled={soundEnabled}
            quizIndex={quizIndex}
            onIndexChange={setQuizIndex}
            answers={quizAnswers}
            shuffledOptionsMap={quizShuffled}
            onSelect={(id, val) => setQuizAnswers((prev) => ({ ...prev, [id]: val }))}
            onSubmit={finishQuiz}
          />
        ) : null}

        {stage === 'results' ? (
          <ResultsPage
            result={result}
            onRetry={retryQuiz}
            onReviewLessons={() => { setSelectedLessonIdx(null); go('lessons'); }}
            onClaimBadge={() => go('finish')}
          />
        ) : null}

        {stage === 'finish' ? (
          <FinishPage bestScore={bestScore} lastScore={lastResult ? lastResult.correct : null} onPlayAgain={() => setConfirmOpen(true)} />
        ) : null}
      </main>

      {footer ? <FooterBar {...footer} /> : null}

      <ConfirmModal
        open={confirmOpen}
        title="Reset progress?"
        message="This clears your completed lessons, solved practice questions, and best score so you can start fresh."
        confirmLabel="Yes, reset"
        onConfirm={confirmReset}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
