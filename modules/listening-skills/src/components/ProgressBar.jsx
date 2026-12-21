import React from 'react';

export default function ProgressBar({ value = 0, color = '#1F5FBF', label }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-label={label || 'Progress'}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}
