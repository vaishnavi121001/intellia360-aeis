import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { OBJECTIVES_SUMMARY, SUBTOPICS } from '../data/subtopics.js';
import ReadAloudButton from '../components/ReadAloudButton.jsx';

export default function StageB_Objectives({ muted, onNext }) {
  const goalsAudio = OBJECTIVES_SUMMARY.map((o) => o.text).join(' ');

  return (
    <div style={{ maxWidth: 920, margin: '0 auto' }}>
      <div className="learn-card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
              Learning Goals
            </div>
            <h2 className="lesson-heading">What You Will Be Able To Do</h2>
          </div>
          <ReadAloudButton text={goalsAudio} muted={muted} label="Listen to Goals" />
        </div>

        <div className="grid-2" style={{ marginBottom: 20 }}>
          {OBJECTIVES_SUMMARY.map((obj) => (
            <div
              key={obj.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                padding: 16,
                borderRadius: 16,
                background: `${obj.color}0d`,
                border: `1.5px solid ${obj.color}33`,
              }}
            >
              <span style={{ fontSize: 26 }} aria-hidden="true">{obj.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <CheckCircle2 size={17} color={obj.color} />
                  <span style={{ fontSize: 13, fontWeight: 800, color: obj.color }}>Goal {obj.id}</span>
                </div>
                <p style={{ fontSize: 17.5, fontWeight: 700, color: 'var(--color-ink)' }}>{obj.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: 16, borderRadius: 16, background: 'var(--color-cream)', border: '1.5px solid #f3e6c8', marginBottom: 20 }}>
          <div className="small-label" style={{ marginBottom: 8 }}>All 11 Reading Skills Included</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
            {SUBTOPICS.map((s) => (
              <div key={s.id} style={{ fontSize: 15, fontWeight: 600 }}>
                <strong>{s.num}.</strong> {s.title}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={onNext}>
            <span>Next: How Reading Detectives Work</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
