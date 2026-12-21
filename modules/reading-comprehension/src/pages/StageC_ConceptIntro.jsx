import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import ReadingMascot from '../components/ReadingMascot.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import { CONCEPT_EXAMPLES } from '../data/lessons.js';

export default function StageC_ConceptIntro({ muted, onNext }) {
  const [revealedIds, setRevealedIds] = useState([]);

  const introLine =
    'Good readers never guess blindly! Look inside stories, notices, and messages for exact clue words.';

  const toggleReveal = (id) => {
    if (!revealedIds.includes(id)) {
      setRevealedIds((prev) => [...prev, id]);
    }
  };

  return (
    <div style={{ maxWidth: 940, margin: '0 auto' }}>
      <div className="learn-card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', padding: 16, borderRadius: 18, background: '#f5f2ff', border: '1.5px solid #e1d8ff', marginBottom: 20 }}>
          <ReadingMascot mood="curious" size={78} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
              Reading Detective Idea
            </div>
            <h2 className="lesson-heading" style={{ marginBottom: 4 }}>How Do We Find Answers in Text?</h2>
            <p style={{ fontSize: 17.5 }}>{introLine}</p>
          </div>
          <ReadAloudButton text={introLine} muted={muted} label="Read aloud" />
        </div>

        <p className="instruction-text" style={{ marginBottom: 14 }}>
          Tap each card below to uncover a worked reading clue:
        </p>

        <div className="grid-3" style={{ marginBottom: 22 }}>
          {CONCEPT_EXAMPLES.map((ex) => {
            const shown = revealedIds.includes(ex.id);
            return (
              <div
                key={ex.id}
                className="learn-card"
                style={{ padding: 16, borderTop: `6px solid ${ex.color}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}
              >
                <div>
                  <span style={{ fontSize: 12.5, fontWeight: 800, color: ex.color, textTransform: 'uppercase' }}>
                    {ex.badge}
                  </span>
                  <h3 style={{ fontSize: 18, fontWeight: 800, margin: '4px 0 8px' }}>{ex.title}</h3>
                  <div style={{ padding: 10, borderRadius: 10, background: 'var(--color-cream)', fontSize: 15.5, border: '1px solid #f0dfc0', marginBottom: 8 }}>
                    &ldquo;{ex.sample}&rdquo;
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{ex.question}</div>
                </div>

                {shown ? (
                  <div style={{ padding: 10, borderRadius: 10, background: 'var(--color-success-bg)', border: '1.5px solid var(--color-success)', fontSize: 15.5 }}>
                    <strong>Answer:</strong> {ex.answer}
                    <div style={{ fontSize: 13.5, color: '#14532d', marginTop: 4 }}>Tip: {ex.tip}</div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => toggleReveal(ex.id)}
                    style={{ width: '100%' }}
                  >
                    <Sparkles size={16} color={ex.color} /> Show Worked Answer
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={onNext}>
            <span>Start Guided Lessons (11 Skills)</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
