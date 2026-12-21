import React from 'react';
import { CheckCircle2, Lightbulb } from 'lucide-react';

/**
 * Accessible feedback banner using icon + heading + message (never colour alone).
 */
export default function FeedbackPanel({ status, title, message, hint }) {
  if (!status && !hint) return null;
  const isSuccess = status === 'correct';

  return (
    <div
      className={`feedback-panel ${isSuccess ? 'is-success' : 'is-retry'}`}
      role="status"
      aria-live="polite"
    >
      {isSuccess ? (
        <CheckCircle2 size={22} color="#1B7F3B" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      ) : (
        <Lightbulb size={22} color="#B45309" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      )}
      <div>
        <div style={{ fontWeight: 800, marginBottom: 2 }}>
          {title || (isSuccess ? 'Great listening! That is right!' : status === 'retry' ? 'Good try! Listen again.' : 'Hint')}
        </div>
        {message && <div>{message}</div>}
        {hint && <div style={{ marginTop: 4, fontWeight: 700 }}>Hint: {hint}</div>}
      </div>
    </div>
  );
}
