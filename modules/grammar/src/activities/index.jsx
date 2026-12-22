/**
 * Reusable activity primitives for the mission framework.
 *
 * Each activity takes:
 *   - config: activity-specific content (items, buckets, target, etc.)
 *   - stepApi: { onPass, onFail, setHint, setInfo, color } from MissionShell
 *
 * Primitives:
 *   CardSortActivity      — sort cards into labelled buckets
 *   MatchPairsActivity    — match left ↔ right by tapping
 *   SentenceBuilderActivity — order word tiles into a sentence
 *   ScenePositionActivity — move an object onto a target zone
 *   WordChangeActivity    — pick the correct form / word / punctuation
 */

import { useState, useMemo, useEffect } from 'react';
import { Icon } from '../components/Icons';

/* ----------------- Card Sort ----------------- */
export function CardSortActivity({ config, stepApi }) {
  const { items, buckets, successMessage, hint } = config;
  // state.cardId -> bucketId (or null)
  const [placements, setPlacements] = useState({});
  const [picked, setPicked] = useState(null);

  const allPlaced = items.every((it) => placements[it.id]);
  const allCorrect = allPlaced && items.every((it) => placements[it.id] === it.correctBucket);

  useEffect(() => {
    if (allPlaced) {
      if (allCorrect) stepApi.onPass(successMessage || 'All sorted correctly!');
      else stepApi.onFail(hint || 'A few are in the wrong place. Tap a card to move it.');
    }
  }, [allPlaced, allCorrect]); // eslint-disable-line

  const place = (cardId, bucketId) => {
    setPlacements((p) => ({ ...p, [cardId]: bucketId }));
    setPicked(null);
  };
  const remove = (cardId) => setPlacements((p) => ({ ...p, [cardId]: null }));

  return (
    <div style={{ '--mission-color': stepApi.color }}>
      {/* Available cards */}
      <div style={{ marginBottom: 16 }}>
        <p className="act-bucket-label" style={{ color: stepApi.color }}>Tap a card, then a basket</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {items.map((card) => {
            if (placements[card.id]) return null;
            const isPicked = picked === card.id;
            return (
              <button
                key={card.id}
                type="button"
                className={`act-tile${isPicked ? ' is-selected' : ''}`}
                onClick={() => setPicked(isPicked ? null : card.id)}
                aria-pressed={isPicked}
              >
                {card.emoji && <span style={{ marginRight: 6 }}>{card.emoji}</span>}
                {card.label}
              </button>
            );
          })}
          {items.every((it) => placements[it.id]) && (
            <p style={{ color: '#6b6886', fontSize: 13, margin: 0 }}>All cards placed.</p>
          )}
        </div>
      </div>

      {/* Buckets */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(buckets.length, 3)}, 1fr)`, gap: 12 }}>
        {buckets.map((b) => {
          const inside = items.filter((it) => placements[it.id] === b.id);
          const correctIn = inside.filter((it) => it.correctBucket === b.id).length;
          const isFull = allPlaced && inside.every((it) => it.correctBucket === b.id) && inside.length > 0;
          return (
            <div key={b.id} className={`act-bucket${isFull ? ' is-full' : ''}`}>
              <p className="act-bucket-label">{b.label}{allPlaced ? `  (${correctIn}/${inside.length} right)` : ''}</p>
              <div className="act-bucket-items">
                {inside.length === 0 && !picked && (
                  <p style={{ color: '#a5a0bf', fontSize: 12, margin: 0 }}>Empty — tap to drop here.</p>
                )}
                {inside.map((card) => (
                  <button key={card.id} type="button" className="act-tile" onClick={() => remove(card.id)} title="Move back">
                    {card.emoji && <span style={{ marginRight: 4 }}>{card.emoji}</span>}
                    {card.label}
                  </button>
                ))}
              </div>
              {picked && (
                <button
                  type="button"
                  style={{ marginTop: 8, padding: '6px 12px', background: stepApi.color, color: '#fff', border: 0, borderRadius: 999, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
                  onClick={() => place(picked, b.id)}
                >
                  Drop here
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------- Match Pairs ----------------- */
export function MatchPairsActivity({ config, stepApi }) {
  const { pairs, successMessage, hint } = config;
  const [matched, setMatched] = useState({}); // leftId -> rightId
  const [pickedLeft, setPickedLeft] = useState(null);

  const allMatched = pairs.every((p) => matched[p.leftId] === p.rightId);

  useEffect(() => {
    if (allMatched) stepApi.onPass(successMessage || 'All matched correctly!');
  }, [allMatched]); // eslint-disable-line

  const shuffledRights = useMemo(() => {
    const arr = pairs.map((p) => ({ id: p.rightId, label: p.rightLabel }));
    // deterministic shuffle so tests are stable (swap first & last)
    return arr.reverse();
  }, [pairs]);

  const pickLeft = (id) => setPickedLeft(id === pickedLeft ? null : id);
  const pickRight = (rid) => {
    if (!pickedLeft) return;
    const correct = pairs.find((p) => p.leftId === pickedLeft)?.rightId === rid;
    if (correct) {
      setMatched((m) => ({ ...m, [pickedLeft]: rid }));
      setPickedLeft(null);
    } else {
      stepApi.onFail(hint || 'Not a match — try another.');
    }
  };

  return (
    <div style={{ '--mission-color': stepApi.color }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div>
          {pairs.map((p) => {
            const isPicked = pickedLeft === p.leftId;
            const isDone = matched[p.leftId];
            return (
              <button
                key={p.leftId}
                type="button"
                className={`act-tile${isPicked ? ' is-selected' : ''}${isDone ? ' is-correct' : ''}`}
                onClick={() => pickLeft(p.leftId)}
                disabled={!!isDone}
                style={{ display: 'flex', width: '100%', justifyContent: 'flex-start', marginBottom: 6 }}
              >
                <span>{p.leftLabel}</span>
                {isDone && <Icon name="check" size={14} />}
              </button>
            );
          })}
        </div>
        <div>
          {shuffledRights.map((r) => {
            const isDone = Object.values(matched).includes(r.id);
            return (
              <button
                key={r.id}
                type="button"
                className={`act-tile${isDone ? ' is-correct' : ''}`}
                onClick={() => pickRight(r.id)}
                disabled={isDone || !pickedLeft}
                style={{ display: 'flex', width: '100%', justifyContent: 'flex-start', marginBottom: 6 }}
              >
                <span>{r.label}</span>
                {isDone && <Icon name="check" size={14} />}
              </button>
            );
          })}
        </div>
      </div>
      {!pickedLeft && !allMatched && (
        <p style={{ color: '#6b6886', fontSize: 13, marginTop: 10 }}>Tap one on the left, then its match on the right.</p>
      )}
    </div>
  );
}

/* ----------------- Sentence Builder ----------------- */
export function SentenceBuilderActivity({ config, stepApi }) {
  const { targetTokens, successMessage, hint, prompt } = config;
  const [built, setBuilt] = useState([]); // list of token indices

  const scrambled = useMemo(() => {
    const arr = targetTokens.map((t, i) => ({ t, i }));
    // simple reverse — enough shuffling for most primary-2 sentences
    return arr.reverse();
  }, [targetTokens]);

  const isCorrect = built.length === targetTokens.length &&
    built.every((idx, pos) => targetTokens[idx] === targetTokens[pos]);

  useEffect(() => {
    if (built.length === targetTokens.length) {
      if (isCorrect) stepApi.onPass(successMessage || 'Perfect sentence!');
      else stepApi.onFail(hint || 'The words are not in order yet. Reset and try again.');
    }
  }, [built]); // eslint-disable-line

  const tap = (idx) => { if (!built.includes(idx)) setBuilt([...built, idx]); };
  const pop = () => setBuilt(built.slice(0, -1));
  const reset = () => setBuilt([]);

  return (
    <div style={{ '--mission-color': stepApi.color }}>
      {prompt && <p style={{ fontSize: 14, color: '#5d5878', marginBottom: 10 }}>{prompt}</p>}
      <div className="act-sentence-strip" style={isCorrect ? { background: '#ecfdf5', borderColor: '#a7f3d0' } : {}}>
        {built.length === 0 ? (
          <p className="act-sentence-slot-empty">Your sentence will appear here…</p>
        ) : (
          built.map((idx, pos) => (
            <button key={pos} type="button" className="act-tile is-selected" onClick={pop} style={{ borderStyle: 'solid' }}>
              {targetTokens[idx]}
            </button>
          ))
        )}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        {scrambled.map(({ t, i }) => (
          <button
            key={i}
            type="button"
            className={`act-tile${built.includes(i) ? ' is-used' : ''}`}
            onClick={() => tap(i)}
            disabled={built.includes(i)}
          >
            {t}
          </button>
        ))}
      </div>
      <button type="button" onClick={reset} style={{ padding: '6px 12px', background: 'transparent', border: '1.5px solid #e7e3f3', borderRadius: 999, color: '#6b6886', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
        Reset
      </button>
    </div>
  );
}

/* ----------------- Scene Position ----------------- */
export function ScenePositionActivity({ config, stepApi }) {
  const { object, objectEmoji, zones, target, successMessage, hint } = config;
  const [placedZone, setPlacedZone] = useState(null);

  useEffect(() => {
    if (placedZone === target) stepApi.onPass(successMessage || `The ${object} is on target!`);
    else if (placedZone) stepApi.onFail(hint || `Try another zone for the ${object}.`);
  }, [placedZone]); // eslint-disable-line

  return (
    <div style={{ '--mission-color': stepApi.color }}>
      <p style={{ fontSize: 13, color: '#6b6886', marginTop: 0, marginBottom: 10 }}>
        Tap a zone to place the <strong>{object}</strong> there.
      </p>
      <div className="act-scene">
        {zones.map((z) => {
          const isHere = placedZone === z.id;
          const isTargetZone = placedZone && placedZone === target && placedZone === z.id;
          return (
            <button
              key={z.id}
              type="button"
              className={`act-scene-zone${isTargetZone ? ' is-target' : ''}`}
              style={{ left: `${z.x}%`, top: `${z.y}%` }}
              onClick={() => setPlacedZone(z.id)}
            >
              {isHere ? <span style={{ fontSize: 28 }}>{objectEmoji}</span> : z.label}
            </button>
          );
        })}
      </div>
      {!placedZone && (
        <p style={{ fontSize: 13, color: '#6b6886', marginTop: 10 }}>Pick the zone that matches the instruction.</p>
      )}
    </div>
  );
}

/* ----------------- Word Change (pick the right option) ----------------- */
export function WordChangeActivity({ config, stepApi }) {
  const { prompt, options, correct, successMessage, hint, before, after } = config;
  const [chosen, setChosen] = useState(null);

  useEffect(() => {
    if (chosen === correct) stepApi.onPass(successMessage || 'That fits!');
    else if (chosen != null) stepApi.onFail(hint || 'Not quite — try another.');
  }, [chosen]); // eslint-disable-line

  return (
    <div style={{ '--mission-color': stepApi.color }}>
      {prompt && <p style={{ fontSize: 14, color: '#5d5878', marginBottom: 12 }}>{prompt}</p>}
      <div style={{ background: '#fff', border: '2px dashed #d7d2eb', borderRadius: 14, padding: 16, marginBottom: 14, fontSize: 18, fontWeight: 600, color: '#1b1238', textAlign: 'center' }}>
        {before}
        <span style={{
          display: 'inline-block', minWidth: 80, margin: '0 6px',
          padding: '2px 10px', borderRadius: 8,
          background: chosen ? (chosen === correct ? '#ecfdf5' : '#fef2f2') : '#f5f0ff',
          color: chosen ? (chosen === correct ? '#065f46' : '#7f1d1d') : '#4b3f85',
          borderBottom: `3px solid ${chosen ? (chosen === correct ? '#10b981' : '#ef4444') : stepApi.color}`,
        }}>
          {chosen || '___'}
        </span>
        {after}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`act-tile${chosen === opt ? (opt === correct ? ' is-correct' : ' is-wrong') : ''}`}
            onClick={() => setChosen(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
