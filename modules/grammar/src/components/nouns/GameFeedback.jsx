/**
 * GameFeedback — shared success / retry / hint panel for the noun games.
 * Never uses colour alone — icon + wording + colour all reinforce state.
 */

import { Check, Lightbulb, Sparkles, X } from 'lucide-react';

export function GameFeedback({ state, children }) {
  // state: 'success' | 'retry' | 'hint'
  const styles = {
    success: { bg: '#ecfdf5', border: '#a7f3d0', fg: '#065f46', Icon: Sparkles, label: 'Nice!' },
    retry:   { bg: '#fef2f2', border: '#fecaca', fg: '#9f1239', Icon: X,        label: 'Try again:' },
    hint:    { bg: '#fef3c7', border: '#fde68a', fg: '#92400e', Icon: Lightbulb, label: 'Hint:' },
  }[state] || { bg: '#fff', border: '#e7e3f3', fg: '#1b1238', Icon: Check, label: '' };
  const { bg, border, fg, Icon, label } = styles;
  return (
    <div
      role="status"
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 10,
        padding: '12px 16px', borderRadius: 14,
        background: bg, border: `1.5px solid ${border}`, color: fg,
        fontSize: 14, lineHeight: 1.5, marginTop: 12,
      }}
    >
      <Icon size={18} aria-hidden style={{ flexShrink: 0, marginTop: 2 }} />
      <span>
        <strong style={{ marginRight: 6 }}>{label}</strong>
        {children}
      </span>
    </div>
  );
}
