import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Gamepad2,
  Lightbulb,
  MapPin,
  Play,
  Sparkles,
} from 'lucide-react';
import { SUBTOPICS } from '../data/subtopics.js';
import { GUIDED_LESSONS } from '../data/lessons.js';
import { PASSAGES } from '../data/passages.js';
import { SIM_STORIES } from '../data/simStories.js';
import { PRACTICE_QUESTIONS } from '../data/practiceBank.js';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import PassageReader from '../components/PassageReader.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import StorySimulationPlayer from '../components/StorySimulationPlayer.jsx';
import { LessonSkillArtwork } from '../components/StoryIllustration.jsx';
import { shuffleItems } from '../utils/shuffle.js';
import { checkOptionAnswer } from '../utils/answerCheck.js';
import { speakRightWrong, stopAudio } from '../utils/audio.js';

const LESSON_TABS = [
  { id: 'introduction', stepNum: 1, label: 'Introduction', icon: BookOpen },
  { id: 'simulation', stepNum: 2, label: 'Story Simulation', icon: Play },
  { id: 'practice', stepNum: 3, label: 'Practise (5 Qs)', icon: Sparkles },
];

export default function StageD_GuidedLessons({
  initialSubtopicId = null,
  completedLessons = [],
  practiceSolved = {},
  muted,
  onSelectLesson,
  onCompleteLesson,
  onMarkPracticeSolved,
  onOpenGames,
  onOpenMockExam,
  onNextStage,
}) {
  const [selectedSubId, setSelectedSubId] = useState(initialSubtopicId);
  const [activeTab, setActiveTab] = useState('introduction'); // 'introduction' | 'simulation' | 'practice'

  const [pracIdx, setPracIdx] = useState(0);
  const [pracPicked, setPracPicked] = useState('');
  const [pracStatus, setPracStatus] = useState(null);
  const [pracHint, setPracHint] = useState(false);

  useEffect(() => {
    setSelectedSubId(initialSubtopicId);
    setActiveTab('introduction');
    setPracIdx(0);
    setPracPicked('');
    setPracStatus(null);
    setPracHint(false);
  }, [initialSubtopicId]);

  const subIndex = SUBTOPICS.findIndex((s) => s.id === selectedSubId);
  const subtopic = subIndex >= 0 ? SUBTOPICS[subIndex] : null;
  const lesson = subtopic ? GUIDED_LESSONS.find((l) => l.subtopicId === subtopic.id) : null;
  const simStory = subtopic ? SIM_STORIES[subtopic.id] : null;

  const pracItems = useMemo(
    () => (subtopic ? PRACTICE_QUESTIONS.filter((q) => q.subtopicId === subtopic.id).slice(0, 5) : []),
    [subtopic?.id]
  );
  const currentPracQ = pracItems[pracIdx] || pracItems[0];
  const currentPracPassage = currentPracQ ? PASSAGES[currentPracQ.passageId] : null;
  const shuffledPracOpts = useMemo(
    () => (currentPracQ ? shuffleItems(currentPracQ.options) : []),
    [currentPracQ?.id]
  );

  const openLessonCard = (subId, initialTab = 'introduction') => {
    stopAudio();
    setSelectedSubId(subId);
    onSelectLesson && onSelectLesson(subId);
    setActiveTab(initialTab);
    setPracIdx(0);
    setPracPicked('');
    setPracStatus(null);
    setPracHint(false);
  };

  const backToAllCards = () => {
    stopAudio();
    setSelectedSubId(null);
    onSelectLesson && onSelectLesson(null);
  };

  const switchTab = (tabId) => {
    stopAudio();
    setActiveTab(tabId);
    if (tabId === 'practice') {
      setPracPicked('');
      setPracStatus(null);
      setPracHint(false);
    }
  };

  const handlePracSelect = (optId) => {
    if (pracStatus === 'correct' || !currentPracQ || !subtopic) return;
    setPracPicked(optId);
    if (checkOptionAnswer(optId, currentPracQ.correctOptionId)) {
      setPracStatus('correct');
      setPracHint(false);
      onMarkPracticeSolved && onMarkPracticeSolved(subtopic.id, currentPracQ.id);
      if (pracIdx === pracItems.length - 1 && lesson) {
        onCompleteLesson && onCompleteLesson(lesson.id);
      }
      speakRightWrong(true, muted);
    } else {
      setPracStatus('retry');
      speakRightWrong(false, muted);
    }
  };

  const nextSubtopic = subIndex + 1 < SUBTOPICS.length ? SUBTOPICS[subIndex + 1] : null;

  const handleNextPrac = () => {
    stopAudio();
    if (pracIdx + 1 < pracItems.length) {
      setPracIdx(pracIdx + 1);
      setPracPicked('');
      setPracStatus(null);
      setPracHint(false);
    } else {
      if (lesson) onCompleteLesson && onCompleteLesson(lesson.id);
      if (nextSubtopic) {
        openLessonCard(nextSubtopic.id, 'introduction');
      } else {
        onNextStage && onNextStage();
      }
    }
  };

  /* ========================================================================
     DIRECT LESSON VIEW: 1. INTRODUCTION -> 2. STORY SIMULATION -> 3. PRACTISE (5 QS)
     ======================================================================== */
  if (subtopic && lesson && simStory) {
    const solvedInSub = pracItems.filter((q) => Boolean((practiceSolved[subtopic.id] || {})[q.id])).length;
    const introSpeech = `${subtopic.title}. ${lesson.explanation}`;

    return (
      <div style={{ maxWidth: 1020, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Clean Lesson Breadcrumb + 3-Step Hierarchy Tabs */}
        <div className="learn-card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-outline"
                onClick={backToAllCards}
                style={{ minHeight: 38, padding: '5px 12px', fontSize: 14 }}
              >
                <ArrowLeft size={15} /> All Lessons
              </button>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--color-ink)' }}>
                <span style={{ color: subtopic.color }}>{subtopic.icon} Lesson {subtopic.num}:</span> {subtopic.title}
              </div>
            </div>
            <span style={{ fontSize: 13.5, fontWeight: 800, color: subtopic.color }}>
              Practise: {solvedInSub}/5
            </span>
          </div>

          <div className="lesson-stepper-tabs" role="tablist" aria-label="Lesson steps">
            {LESSON_TABS.map((t) => {
              const isAct = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  onClick={() => switchTab(t.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    minHeight: 44,
                    padding: '8px 12px',
                    borderRadius: 12,
                    border: isAct ? `2px solid ${subtopic.color}` : '1.5px solid var(--color-line)',
                    background: isAct ? subtopic.color : '#ffffff',
                    color: isAct ? '#ffffff' : 'var(--color-ink)',
                    fontWeight: 800,
                    fontSize: 14.5,
                    cursor: 'pointer',
                    transition: 'all 180ms ease',
                  }}
                >
                  <t.icon size={16} />
                  <span>{t.stepNum}. {t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 1: LARGE GLOSSY VISUAL + KID-FRIENDLY INTRODUCTION */}
        {activeTab === 'introduction' && (
          <div className="learn-card" style={{ maxWidth: 860, width: '100%', margin: '0 auto', padding: '24px 26px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <span style={{ fontSize: 12.5, fontWeight: 800, color: subtopic.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Lesson {subtopic.num} · Introduction
                </span>
                <h2 className="lesson-heading" style={{ fontSize: 26 }}>{subtopic.title}</h2>
              </div>
              <ReadAloudButton text={introSpeech} muted={muted} color={subtopic.color} label="Listen" />
            </div>

            <div
              style={{
                borderRadius: 22,
                padding: 5,
                background: `linear-gradient(135deg, ${subtopic.color}66, #ffc83d88, #0f766e66)`,
                boxShadow: '0 16px 36px -14px rgba(42, 15, 99, 0.25)',
              }}
            >
              <div style={{ borderRadius: 18, overflow: 'hidden', background: '#ffffff' }}>
                <LessonSkillArtwork subtopicId={subtopic.id} alt={`${subtopic.title} illustration`} height={265} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-ink)', lineHeight: 1.5 }}>
                {lesson.explanation}
              </p>

              {lesson.kidRuleChips && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
                  {lesson.kidRuleChips.map((chip) => (
                    <div
                      key={chip}
                      style={{
                        padding: '10px 14px',
                        borderRadius: 14,
                        background: `${subtopic.color}10`,
                        border: `1.5px solid ${subtopic.color}2e`,
                        fontSize: 15.5,
                        fontWeight: 800,
                        color: '#1b1238',
                        textAlign: 'center',
                      }}
                    >
                      {chip}
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', padding: '12px 14px', borderRadius: 14, background: 'var(--color-cream)', border: '1.5px solid #f3e6c8', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontSize: 14, fontWeight: 800, color: '#b45309' }}>Clue Words:</span>
                  {lesson.highlightWords.map((w) => (
                    <span key={w} className="clue-highlight" style={{ fontSize: 14, fontWeight: 700 }}>
                      {w}
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#1b7f3b' }}>
                  Example: {lesson.workedExample.prompt} → <strong>{lesson.workedExample.answer}</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn-main"
                onClick={() => switchTab('simulation')}
                style={{ backgroundColor: subtopic.color }}
              >
                <Play size={18} fill="currentColor" />
                <span>Next: {simStory.placeName} Story Simulation</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SINGAPORE STORY SIMULATION */}
        {activeTab === 'simulation' && (
          <StorySimulationPlayer
            lesson={lesson}
            subtopic={subtopic}
            simStory={simStory}
            muted={muted}
            onMarkSimulationDone={onCompleteLesson}
            onGoPracticeTab={() => switchTab('practice')}
          />
        )}

        {/* STEP 3: PRACTISE (5 QUESTIONS PER LESSON) */}
        {activeTab === 'practice' && currentPracQ && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="learn-card" style={{ padding: '12px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontWeight: 800, color: subtopic.color }}>
                Question {pracIdx + 1} of {pracItems.length} · Solved: {solvedInSub} / {pracItems.length}
              </span>
              <div style={{ flex: 1, minWidth: 180, maxWidth: 280 }}>
                <ProgressBar value={((pracIdx + 1) / pracItems.length) * 100} color={subtopic.color} />
              </div>
              <button
                type="button"
                className="btn-outline"
                onClick={backToAllCards}
                style={{ minHeight: 38, padding: '4px 12px', fontSize: 14 }}
              >
                All Lessons
              </button>
            </div>

            <div className="reading-workspace">
              <div className="passage-sticky">
                <PassageReader passage={currentPracPassage} muted={muted} />
              </div>

              <div className="learn-card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span
                    style={{
                      padding: '3px 10px',
                      borderRadius: 999,
                      background: `${subtopic.color}18`,
                      color: subtopic.color,
                      fontSize: 12.5,
                      fontWeight: 800,
                      textTransform: 'uppercase',
                    }}
                  >
                    {currentPracQ.level}
                  </span>
                  <ReadAloudButton text={currentPracQ.question} muted={muted} label="Read question" />
                </div>

                <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 14 }}>{currentPracQ.question}</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {shuffledPracOpts.map((opt) => {
                    const sel = pracPicked === opt.id;
                    const cls = sel && pracStatus === 'correct' ? 'is-correct' : sel && pracStatus === 'retry' ? 'is-retry' : '';
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`btn-option ${cls}`}
                        onClick={() => handlePracSelect(opt.id)}
                      >
                        <span>{opt.text}</span>
                        {sel && pracStatus === 'correct' && <span>✓</span>}
                      </button>
                    );
                  })}
                </div>

                {pracStatus !== 'correct' && (
                  <div style={{ marginTop: 12 }}>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setPracHint((h) => !h)}
                      style={{ minHeight: 38, padding: '5px 12px', fontSize: 14 }}
                    >
                      <Lightbulb size={15} color="#b45309" /> {pracHint ? 'Hide Hint' : 'Hint'}
                    </button>
                    {pracHint && (
                      <div style={{ marginTop: 8, padding: 12, borderRadius: 12, background: '#fffbeb', border: '1.5px solid #fcd34d', fontSize: 15.5, color: '#78350f' }}>
                        <strong>Hint:</strong> {currentPracQ.hint}
                      </div>
                    )}
                  </div>
                )}

                <FeedbackBanner
                  status={pracStatus}
                  message={
                    pracStatus === 'correct'
                      ? currentPracQ.explanation
                      : pracStatus === 'retry'
                      ? 'Check the passage on the left and try again!'
                      : ''
                  }
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
                  <button
                    type="button"
                    className="btn-outline"
                    disabled={pracIdx === 0}
                    onClick={() => {
                      stopAudio();
                      setPracIdx(Math.max(0, pracIdx - 1));
                      setPracPicked('');
                      setPracStatus(null);
                      setPracHint(false);
                    }}
                  >
                    Previous Q
                  </button>
                  <button type="button" className="btn-main" onClick={handleNextPrac} style={{ backgroundColor: subtopic.color }}>
                    <span>
                      {pracIdx + 1 < pracItems.length
                        ? 'Next Question'
                        : nextSubtopic
                        ? `Next: Lesson ${nextSubtopic.num}`
                        : 'Finish & Mock Exam'}
                    </span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ========================================================================
     CLEAN AEIS LESSONS DASHBOARD (MINIMAL TEXT, VISUAL PHOTO CARDS)
     ======================================================================== */
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 className="lesson-heading">Reading Lessons</h2>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 999,
              background: '#ffffff',
              border: '1.5px solid var(--color-line)',
              fontSize: 13.5,
              fontWeight: 800,
              color: 'var(--color-royal)',
            }}
          >
            {completedLessons.length} / {SUBTOPICS.length} Completed
          </span>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={onOpenGames} style={{ minHeight: 42, padding: '6px 14px', fontSize: 14.5 }}>
            <Gamepad2 size={16} /> Reading Games
          </button>
          <button type="button" className="btn-main" onClick={onOpenMockExam} style={{ minHeight: 42, padding: '8px 18px', fontSize: 15 }}>
            <ClipboardCheck size={16} /> Mock Exam
          </button>
        </div>
      </div>

      <div className="grid-3">
        {SUBTOPICS.map((s) => {
          const les = GUIDED_LESSONS.find((l) => l.subtopicId === s.id);
          const sim = SIM_STORIES[s.id];
          const done = les && completedLessons.includes(les.id);
          const firstFiveIds = PRACTICE_QUESTIONS.filter((q) => q.subtopicId === s.id).slice(0, 5).map((q) => q.id);
          const solvedNum = firstFiveIds.filter((id) => Boolean((practiceSolved[s.id] || {})[id])).length;

          return (
            <button
              key={s.id}
              type="button"
              onClick={() => openLessonCard(s.id, 'introduction')}
              className="learn-card learn-card--interactive"
              style={{ textAlign: 'left', padding: 0, cursor: 'pointer', display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <div style={{ position: 'relative', width: '100%', height: 154, background: `${s.color}18`, overflow: 'hidden' }}>
                <LessonSkillArtwork subtopicId={s.id} alt={`${s.title} illustration`} height={154} />
                <div style={{ position: 'absolute', top: 10, left: 10, right: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: s.color,
                      color: '#ffffff',
                      fontSize: 12,
                      fontWeight: 800,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    }}
                  >
                    Lesson {s.num}
                  </span>
                  {done && (
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: '#1b7f3b',
                        color: '#ffffff',
                        fontSize: 12,
                        fontWeight: 800,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                      }}
                    >
                      ✓ Done
                    </span>
                  )}
                </div>
              </div>

              <div style={{ padding: '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10, width: '100%' }}>
                <div>
                  <h3 style={{ fontSize: 17.5, fontWeight: 800, color: 'var(--color-ink)', lineHeight: 1.3, marginBottom: 4 }}>
                    {s.icon} {s.shortTitle}
                  </h3>
                  {sim && (
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
                      <MapPin size={13} color={s.color} />
                      <span>{sim.placeName} · {sim.foodIcon} {sim.foodName}</span>
                    </div>
                  )}
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, color: 'var(--color-muted)', marginBottom: 5 }}>
                    <span>Practise: {solvedNum}/5</span>
                    <span style={{ color: s.color }}>Open Lesson →</span>
                  </div>
                  <ProgressBar value={(solvedNum / 5) * 100} color={s.color} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
