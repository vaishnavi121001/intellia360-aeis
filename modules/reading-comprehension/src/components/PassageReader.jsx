import React from 'react';
import StoryIllustration from './StoryIllustration.jsx';
import ReadAloudButton from './ReadAloudButton.jsx';

/**
 * Always-visible reading paper frame paired with ReadAloud and optional clue highlighting or tapping.
 */
export default function PassageReader({
  passage,
  muted = false,
  highlightedSentenceIdx = null,
  selectedSentenceIdx = null,
  interactiveTap = false,
  onTapSentence,
}) {
  if (!passage) return null;
  const fullText = `${passage.title}. ${passage.sentences.join(' ')}`;

  return (
    <section className="reading-paper-card passage-sticky" aria-label={`Reading passage: ${passage.title}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: 999,
            background: '#ece6ff',
            color: '#2a0f63',
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          {passage.kind}
        </span>
        <ReadAloudButton text={fullText} muted={muted} label="Listen to passage" color="#6a3cf0" />
      </div>

      <h3 className="lesson-heading" style={{ fontSize: 22, marginBottom: 10 }}>
        {passage.title}
      </h3>

      {passage.illustrationId && (
        <div style={{ marginBottom: 12 }}>
          <StoryIllustration illustrationId={passage.illustrationId} alt={passage.alt} height={122} />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {passage.sentences.map((sent, idx) => {
          const isLit = highlightedSentenceIdx === idx;
          const isPicked = selectedSentenceIdx === idx;

          if (interactiveTap) {
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onTapSentence && onTapSentence(idx)}
                style={{
                  textAlign: 'left',
                  padding: '9px 12px',
                  borderRadius: 12,
                  border: isLit
                    ? '2px solid #1b7f3b'
                    : isPicked
                    ? '2px solid #6a3cf0'
                    : '1.5px dashed #d6c8a8',
                  background: isLit ? '#ecfdf5' : isPicked ? '#ece6ff' : '#ffffff',
                  color: '#1b1238',
                  fontSize: 18,
                  lineHeight: 1.5,
                  cursor: 'pointer',
                  fontWeight: isLit || isPicked ? 700 : 400,
                }}
              >
                {sent}
              </button>
            );
          }

          return (
            <p
              key={idx}
              style={{
                fontSize: 18.5,
                lineHeight: 1.55,
                padding: isLit ? '4px 8px' : 0,
                borderRadius: 8,
                background: isLit ? 'rgba(255, 200, 61, 0.42)' : 'transparent',
                borderLeft: isLit ? '4px solid #d97706' : 'none',
                transition: 'background 220ms ease',
              }}
            >
              {sent}
            </p>
          );
        })}
      </div>
    </section>
  );
}
