/**
 * Phase 1 — Discover
 * Children tap objects in the park scene to meet nouns in their world.
 * Once revealThreshold unique hotspots are tapped, the big reveal unlocks.
 */

import { useEffect, useState } from 'react';
import { DISCOVER_SCENE } from '../data/nounLearningData.js';
import { NounHotspot } from '../components/nouns/NounHotspot.jsx';
import { GameFeedback } from '../components/nouns/GameFeedback.jsx';
import { recordHotspot } from '../utils/nounProgress.js';

export function DiscoveryPhase({ onPhaseComplete, color }) {
  const [discovered, setDiscovered] = useState([]);
  const [current, setCurrent] = useState(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (discovered.length >= DISCOVER_SCENE.revealThreshold && !revealed) {
      setRevealed(true);
      onPhaseComplete?.();
    }
  }, [discovered.length, revealed, onPhaseComplete]);

  const tap = (hotspot) => {
    setCurrent(hotspot);
    if (!discovered.includes(hotspot.id)) {
      setDiscovered([...discovered, hotspot.id]);
      recordHotspot(hotspot.id);
    }
  };

  return (
    <div>
      <p className="lp-step-instruction">{DISCOVER_SCENE.prompt}</p>

      <div className="noun-scene" style={{ outlineColor: color }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={DISCOVER_SCENE.imageSrc} alt={DISCOVER_SCENE.imageAlt} className="noun-scene-img" />
        {DISCOVER_SCENE.hotspots.map((h) => (
          <NounHotspot key={h.id} hotspot={h} discovered={discovered.includes(h.id)} onTap={tap} />
        ))}
      </div>

      <p className="noun-scene-progress">
        🔍 Found <strong>{discovered.length}</strong> of {DISCOVER_SCENE.revealThreshold} to unlock the reveal.
      </p>

      {current && (
        <GameFeedback state="success">
          <strong>{current.label}</strong> — {current.explanation}
        </GameFeedback>
      )}

      {revealed && (
        <div className="noun-scene-reveal">
          <p style={{ margin: 0, fontSize: 15, color: '#1b1238', fontWeight: 700 }}>
            {DISCOVER_SCENE.reveal.question}
          </p>
          <strong style={{ display: 'block', marginTop: 8 }}>{DISCOVER_SCENE.reveal.answer}</strong>
          <p>Tap <strong>Next</strong> to learn more about naming words.</p>
        </div>
      )}
    </div>
  );
}
