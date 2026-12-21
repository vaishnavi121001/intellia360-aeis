import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { LESSONS } from '../../data/lessons.js';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';

export default function Objectives({ muted, onOpenLessons }) {
  return (
    <div style={{ maxWidth: 940, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <OwlCompanionBar
        mood="explaining"
        message="Here are all eight listening skills you will master! Each lesson has an Introduction, an Animated Story, and Fun Practice."
        audioId="common-objectives"
        autoPlay={true}
        muted={muted}
        resetKey="app-objectives"
        showAudioButton={true}
        accentColor="#6a3cf0"
      />

      <div className="learn-card" style={{ padding: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
            Learning Objectives
          </div>
          <h1 className="lesson-heading" style={{ fontSize: 26 }}>
            What You Will Master Across All 8 Lessons
          </h1>
        </div>

        <div className="grid-2" style={{ gap: 14, marginBottom: 20 }}>
          {LESSONS.map((lesson) => (
            <div
              key={lesson.id}
              style={{
                padding: 16,
                borderRadius: 18,
                background: `${lesson.color}0d`,
                border: `1.5px solid ${lesson.color}30`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: lesson.color }}>
                Lesson {lesson.num} · {lesson.title}
              </div>
              {lesson.objectives.map((obj) => (
                <div key={obj} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 15 }}>
                  <CheckCircle2 size={17} color={lesson.color} style={{ flexShrink: 0, marginTop: 3 }} />
                  <span style={{ fontWeight: 700, color: 'var(--color-ink)' }}>{obj}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={onOpenLessons}>
            <span>Choose a Lesson to Start</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
