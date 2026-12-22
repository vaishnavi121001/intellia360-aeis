/**
 * Reading-skill activities for the mission framework — per §6.1 of the
 * Intellia360 Primary 2 English Gamification Redesign.
 *
 * Exports:
 *   PassagePanel              — shared passage display with read-aloud of clues
 *   BigIdeaTree               — Main idea / supporting details (card sort)
 *   QuestionWordScanner       — Pick a Wh-word, then highlight the evidence
 *   StoryStripRepair          — Put illustrated events in first/next/then/finally order
 *   EvidenceHighlighter       — Generic: tap the sentence that proves an answer
 */

import { useState, useEffect, useMemo } from 'react';
import { Check, X } from 'lucide-react';

/* ---- PassagePanel — always-visible passage next to the activity. ---- */
export function PassagePanel({ title, paragraphs }) {
  return (
    <aside style={{
      background: '#fbfaff', border: '1px solid #e7e3f3', borderRadius: 16,
      padding: 16, marginBottom: 16, maxWidth: 640,
    }}>
      <p style={{ margin: 0, fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6a3cf0' }}>The passage</p>
      {title && <h3 style={{ margin: '4px 0 10px', fontSize: 17, color: '#1b1238' }}>{title}</h3>}
      {paragraphs.map((p, i) => (
        <p key={i} style={{ margin: '0 0 10px', fontSize: 15, lineHeight: 1.6, color: '#1b1238' }}>{p}</p>
      ))}
    </aside>
  );
}

/* ---- BigIdeaTree — main idea trunk + supporting-detail branches ---- */
export function BigIdeaTreeActivity({ config, stepApi }) {
  const { passage, mainIdea, detailsPool, successMessage } = config;
  // state: picked main idea, and which pool items were placed on branches
  const [pickedMain, setPickedMain] = useState(null);
  const [onBranches, setOnBranches] = useState([]);

  // 3 branches; success = pickedMain === mainIdea.correctId && 3 correct details on branches
  const correctDetails = useMemo(() => detailsPool.filter((d) => d.supports), [detailsPool]);
  const allDetailsPlaced = onBranches.length === correctDetails.length;
  const detailsCorrect = allDetailsPlaced && onBranches.every((id) => correctDetails.find((d) => d.id === id));

  const mainOk = pickedMain === mainIdea.correctId;

  useEffect(() => {
    if (mainOk && detailsCorrect) {
      stepApi.onPass(successMessage || 'Big idea tree complete!');
    }
  }, [mainOk, detailsCorrect]); // eslint-disable-line

  const toggleBranch = (id) => {
    setOnBranches((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length < 3 ? [...cur, id] : cur));
  };

  return (
    <div>
      <PassagePanel {...passage} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
        <div>
          <p style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', color: '#4b3f85', margin: '0 0 6px', letterSpacing: '0.08em' }}>
            🌳 Main idea (tree trunk) — pick ONE
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {mainIdea.options.map((o) => (
              <button key={o.id} type="button" onClick={() => setPickedMain(o.id)}
                className={`act-tile${pickedMain === o.id ? (mainOk ? ' is-correct' : ' is-selected') : ''}`}>
                {o.text}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', color: '#4b3f85', margin: '0 0 6px', letterSpacing: '0.08em' }}>
            🌿 Supporting details (branches) — pick 3
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {detailsPool.map((d) => {
              const isOn = onBranches.includes(d.id);
              return (
                <button key={d.id} type="button" onClick={() => toggleBranch(d.id)}
                  className={`act-tile${isOn ? (d.supports ? ' is-correct' : ' is-wrong') : ''}`}>
                  {d.text}
                </button>
              );
            })}
          </div>
          <p style={{ fontSize: 12, color: '#6b6886', marginTop: 8 }}>
            {onBranches.length} of 3 branches filled.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---- QuestionWordScanner — pick Who/What/When/Where, then the clue sentence ---- */
export function QuestionWordScannerActivity({ config, stepApi }) {
  const { passage, question, correctWh, sentences, correctSentenceId, successMessage, hint } = config;
  const [pickedWh, setPickedWh] = useState(null);
  const [pickedSentence, setPickedSentence] = useState(null);

  const isDone = pickedWh === correctWh && pickedSentence === correctSentenceId;

  useEffect(() => {
    if (isDone) stepApi.onPass(successMessage || `Right — the "${correctWh}" clue is in the passage.`);
    else if (pickedWh && pickedWh !== correctWh) stepApi.onFail(hint || `A different question word fits this better.`);
  }, [pickedWh, pickedSentence]); // eslint-disable-line

  const whWords = ['Who', 'What', 'When', 'Where', 'Why', 'How'];

  return (
    <div>
      <p style={{ fontWeight: 700, color: '#1b1238', marginTop: 0 }}>{question}</p>
      <PassagePanel {...passage} />
      <p style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', color: '#4b3f85', letterSpacing: '0.08em', margin: '0 0 6px' }}>
        1 — Pick a question word
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {whWords.map((w) => (
          <button key={w} type="button" onClick={() => setPickedWh(w)}
            className={`act-tile${pickedWh === w ? (w === correctWh ? ' is-correct' : ' is-wrong') : ''}`}>
            {w}
          </button>
        ))}
      </div>
      <p style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', color: '#4b3f85', letterSpacing: '0.08em', margin: '0 0 6px' }}>
        2 — Tap the sentence that gives the clue
      </p>
      <div style={{ display: 'grid', gap: 6 }}>
        {sentences.map((s) => (
          <button key={s.id} type="button" onClick={() => setPickedSentence(s.id)} style={{
            textAlign: 'left', padding: '10px 14px', borderRadius: 12,
            border: `2px solid ${pickedSentence === s.id ? (s.id === correctSentenceId ? '#10b981' : '#ef4444') : '#e7e3f3'}`,
            background: pickedSentence === s.id ? (s.id === correctSentenceId ? '#ecfdf5' : '#fef2f2') : '#fff',
            color: '#1b1238', fontSize: 14, cursor: 'pointer', fontWeight: 500,
          }}>
            {s.text}
            {pickedSentence === s.id && s.id === correctSentenceId && <Check size={14} style={{ marginLeft: 6, color: '#10b981' }} />}
            {pickedSentence === s.id && s.id !== correctSentenceId && <X size={14} style={{ marginLeft: 6, color: '#ef4444' }} />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---- StoryStripRepair — order events (first, next, then, finally) ---- */
export function StoryStripRepairActivity({ config, stepApi }) {
  const { events, successMessage, hint } = config;
  const [order, setOrder] = useState(() => [...events].sort(() => Math.random() - 0.5).map((e) => e.id));

  const isCorrect = order.every((id, i) => events[i].id === id);

  useEffect(() => {
    if (isCorrect) stepApi.onPass(successMessage || 'Story back in order!');
  }, [isCorrect]); // eslint-disable-line

  const move = (idx, dir) => {
    const j = idx + dir;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[idx], next[j]] = [next[j], next[idx]];
    setOrder(next);
    if (stepApi.setHint) stepApi.setHint(hint);
  };

  const labels = ['FIRST', 'NEXT', 'THEN', 'FINALLY'];

  return (
    <div>
      <p style={{ fontSize: 13, color: '#6b6886', marginTop: 0, marginBottom: 10 }}>
        Use the arrows to reorder. The goal is first → next → then → finally.
      </p>
      <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
        {order.map((id, i) => {
          const ev = events.find((e) => e.id === id);
          const isHereCorrect = events[i].id === id;
          return (
            <li key={id} style={{
              display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: 10, alignItems: 'center',
              padding: '10px 14px', borderRadius: 14,
              background: '#fff',
              border: `2px solid ${isHereCorrect ? '#a7f3d0' : '#e7e3f3'}`,
            }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: isHereCorrect ? '#065f46' : '#6b6886', letterSpacing: '0.08em' }}>
                {labels[i] || `#${i + 1}`}
              </span>
              <span style={{ color: '#1b1238', fontSize: 14 }}>{ev.text}</span>
              <span style={{ display: 'inline-flex', gap: 4 }}>
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0}
                  style={{ padding: 6, border: '1.5px solid #e7e3f3', borderRadius: 8, background: '#fff', cursor: 'pointer' }}
                  aria-label="Move up">▲</button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === order.length - 1}
                  style={{ padding: 6, border: '1.5px solid #e7e3f3', borderRadius: 8, background: '#fff', cursor: 'pointer' }}
                  aria-label="Move down">▼</button>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* Simple pass-through for brief/discover/celebrate */
export function MissionStepStatic({ children }) {
  return <div style={{ color: '#5d5878', fontSize: 14, lineHeight: 1.6 }}>{children}</div>;
}
