import React from 'react';
import { CheckCircle2, Lightbulb } from 'lucide-react';

/**
 * Side/inline feedback banner using icon + label + text (never colour alone).
 */
export default function FeedbackBanner({ status, message, hint }) {
  if (!status && !hint) return null;

  return (
    <div
      className={`feedback-panel ${status === 'correct' ? 'is-success' : 'is-retry'}`}
      role="status"
      aria-live="polite"
    >
      {status === 'correct' ? (
        <CheckCircle2 size={22} color="#1b7f3b" style={{ flexShrink: 0, marginTop: 2 }} />
      ) : (
        <Lightbulb size={22} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
      )}
      <div>
        <div style={{ fontWeight: 800, marginBottom: 2 }}>
          {status === 'correct' ? 'Correct! Well read!' : status === 'retry' ? 'Good try! Have another look.' : 'Hint'}
        </div>
        {message && <div>{message}</div>}
        {hint && <div style={{ marginTop: 4, fontWeight: 600 }}>Hint: {hint}</div>}
      </div>
    </div>
  );
}
