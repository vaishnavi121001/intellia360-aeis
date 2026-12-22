/**
 * Listening-skill activities for the mission framework — per §7 of the
 * Intellia360 Primary 2 English Gamification Redesign.
 *
 * Audio uses the browser Speech Synthesis API so a mission can run without
 * pre-recorded files during development. If you later wire ElevenLabs
 * narration, replace the speak() helper with an audio element.
 *
 * Exports:
 *   ListenReplayButton   — big "Listen / Replay" control that plays a line
 *   MapNavigatorActivity — follow N instructions to walk a character on a map
 *   TicketDeskActivity   — fill a visitor pass from details heard in an audio clip
 *   ConversationCafeActivity — place two speaker lines in the correct order
 */

import { useState, useEffect } from 'react';
import { Volume2, Square, Check, X } from 'lucide-react';

function speak(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.92;
  u.pitch = 1.05;
  window.speechSynthesis.speak(u);
}

/* ---- ListenReplayButton — the audio control used by every mission. ---- */
export function ListenReplayButton({ line, color }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => { if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel(); }, []);

  const toggle = () => {
    if (playing) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(line);
    u.rate = 0.92; u.pitch = 1.05;
    u.onend = () => setPlaying(false);
    u.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  return (
    <button type="button" onClick={toggle}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 10,
        padding: '14px 24px', borderRadius: 999, fontSize: 16, fontWeight: 800,
        color: '#fff', background: playing ? '#ef4444' : color, border: 0, cursor: 'pointer',
        boxShadow: '0 6px 18px -8px rgba(0,0,0,0.3)',
      }}>
      {playing ? <Square size={18} fill="#fff" /> : <Volume2 size={18} />}
      {playing ? 'Stop' : 'Listen'}
    </button>
  );
}

/* ---- MapNavigatorActivity — listen to instructions, step a character on a map ---- */
export function MapNavigatorActivity({ config, stepApi }) {
  const { line, startLabel, steps, successMessage, hint } = config;
  // state: array of location ids in the order the learner clicks
  const [path, setPath] = useState([]);

  const correctPath = steps.map((s) => s.toId);
  const isCorrect = path.length === correctPath.length && path.every((id, i) => id === correctPath[i]);

  useEffect(() => {
    if (isCorrect) stepApi.onPass(successMessage || 'Right route!');
    else if (path.length && path.length === correctPath.length) stepApi.onFail(hint || 'Not quite — tap Listen again.');
  }, [isCorrect, path.length]); // eslint-disable-line

  // All locations shown on the "map"
  const locations = [];
  const seen = new Set();
  // start location
  locations.push({ id: 'start', label: startLabel });
  seen.add('start');
  for (const s of steps) {
    if (!seen.has(s.toId)) { locations.push({ id: s.toId, label: s.toLabel }); seen.add(s.toId); }
  }

  const reset = () => setPath([]);
  const click = (id) => { if (id === 'start' || path.length >= correctPath.length) return; setPath([...path, id]); };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <ListenReplayButton line={line} color={stepApi.color} />
        <span style={{ fontSize: 13, color: '#6b6886' }}>Listen, then tap each stop in order.</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {locations.map((loc, idx) => {
          const usedAt = path.indexOf(loc.id);
          const isCurrent = (usedAt === path.length - 1) && path.length > 0;
          const stepIsCorrect = usedAt >= 0 && correctPath[usedAt] === loc.id;
          const stepIsWrong = usedAt >= 0 && correctPath[usedAt] !== loc.id;
          return (
            <button key={loc.id} type="button" onClick={() => click(loc.id)}
              disabled={loc.id === 'start'}
              style={{
                padding: '14px 16px', textAlign: 'left', borderRadius: 14,
                border: `2px solid ${stepIsCorrect ? '#10b981' : stepIsWrong ? '#ef4444' : '#e7e3f3'}`,
                background: stepIsCorrect ? '#ecfdf5' : stepIsWrong ? '#fef2f2' : loc.id === 'start' ? '#f6f4fc' : '#fff',
                cursor: loc.id === 'start' ? 'default' : 'pointer', fontWeight: 600, color: '#1b1238',
                position: 'relative',
              }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#6b6886', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {loc.id === 'start' ? 'Start' : usedAt >= 0 ? `Stop ${usedAt + 1}` : 'Tap to visit'}
              </span>
              <div style={{ fontSize: 15, marginTop: 4 }}>{loc.label}</div>
              {isCurrent && <span style={{ position: 'absolute', top: 10, right: 10, fontSize: 18 }}>🚶</span>}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 10, fontSize: 13, color: '#6b6886' }}>
        Path: {path.length === 0 ? '(none yet)' : path.map((p) => locations.find((l) => l.id === p)?.label).join(' → ')}
        {' · '}
        <button type="button" onClick={reset} style={{ background: 'transparent', border: 'none', color: '#6a3cf0', fontWeight: 700, cursor: 'pointer', padding: 0 }}>Reset</button>
      </div>
    </div>
  );
}

/* ---- TicketDeskActivity — fill a visitor pass from a listened clip ---- */
export function TicketDeskActivity({ config, stepApi }) {
  const { line, fields, successMessage, hint } = config;
  // fields: [{ id, label, options, correct }]
  const [values, setValues] = useState({});

  const allFilled = fields.every((f) => values[f.id]);
  const allCorrect = allFilled && fields.every((f) => values[f.id] === f.correct);

  useEffect(() => {
    if (allCorrect) stepApi.onPass(successMessage || 'Ticket complete!');
    else if (allFilled) stepApi.onFail(hint || 'One or more fields need another try — Listen again.');
  }, [allCorrect, allFilled]); // eslint-disable-line

  return (
    <div>
      <div style={{ marginBottom: 14 }}>
        <ListenReplayButton line={line} color={stepApi.color} />
      </div>
      <div style={{
        background: '#fbfaff', border: '2px dashed #d7d2eb', borderRadius: 16, padding: 16,
      }}>
        <p style={{ margin: 0, fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4b3f85' }}>
          🎫 Visitor pass
        </p>
        {fields.map((f) => (
          <div key={f.id} style={{ marginTop: 10 }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#1b1238' }}>{f.label}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
              {f.options.map((opt) => {
                const picked = values[f.id] === opt;
                const isCorrect = picked && opt === f.correct;
                const isWrong = picked && opt !== f.correct;
                return (
                  <button key={opt} type="button" onClick={() => setValues((v) => ({ ...v, [f.id]: opt }))}
                    style={{
                      padding: '8px 14px', borderRadius: 999, border: `2px solid ${isCorrect ? '#10b981' : isWrong ? '#ef4444' : '#e7e3f3'}`,
                      background: isCorrect ? '#ecfdf5' : isWrong ? '#fef2f2' : '#fff',
                      color: isCorrect ? '#065f46' : isWrong ? '#7f1d1d' : '#1b1238',
                      fontWeight: 700, fontSize: 13, cursor: 'pointer',
                    }}>
                    {picked && (isCorrect ? <Check size={12} style={{ marginRight: 4 }} /> : <X size={12} style={{ marginRight: 4 }} />)}
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- ConversationCafeActivity — order two speaker lines ---- */
export function ConversationCafeActivity({ config, stepApi }) {
  const { lines, successMessage, hint } = config;
  // scrambled order of line ids
  const scrambled = [...lines].reverse();
  const [order, setOrder] = useState(scrambled.map((l) => l.id));

  const isCorrect = order.every((id, i) => lines[i].id === id);

  useEffect(() => {
    if (isCorrect) stepApi.onPass(successMessage || 'Conversation order is right!');
  }, [isCorrect]); // eslint-disable-line

  const move = (idx, dir) => {
    const j = idx + dir;
    if (j < 0 || j >= order.length) return;
    const next = [...order]; [next[idx], next[j]] = [next[j], next[idx]];
    setOrder(next);
    if (stepApi.setHint) stepApi.setHint(hint);
  };

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
        {lines.map((l) => (
          <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <strong style={{ minWidth: 70, fontSize: 13, color: '#4b3f85' }}>{l.speaker}:</strong>
            <ListenReplayButton line={l.text} color={stepApi.color} />
          </div>
        ))}
      </div>
      <p style={{ fontSize: 13, color: '#6b6886', margin: '14px 0 8px' }}>Put the order right:</p>
      {order.map((id, i) => {
        const line = lines.find((l) => l.id === id);
        const isHereCorrect = lines[i].id === id;
        return (
          <div key={id} style={{
            display: 'grid', gridTemplateColumns: '60px 1fr auto', gap: 10, alignItems: 'center',
            padding: '10px 14px', borderRadius: 14,
            border: `2px solid ${isHereCorrect ? '#a7f3d0' : '#e7e3f3'}`,
            background: '#fff', marginBottom: 6,
          }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#6b6886' }}>#{i + 1}</span>
            <span style={{ fontSize: 14, color: '#1b1238' }}><strong style={{ color: '#4b3f85' }}>{line.speaker}:</strong> {line.text}</span>
            <span style={{ display: 'inline-flex', gap: 4 }}>
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} style={{ padding: 6, border: '1.5px solid #e7e3f3', borderRadius: 8, background: '#fff', cursor: 'pointer' }}>▲</button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === order.length - 1} style={{ padding: 6, border: '1.5px solid #e7e3f3', borderRadius: 8, background: '#fff', cursor: 'pointer' }}>▼</button>
            </span>
          </div>
        );
      })}
    </div>
  );
}
