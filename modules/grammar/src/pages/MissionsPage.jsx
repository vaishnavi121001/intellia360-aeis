import { useState } from 'react';
import { MISSIONS, getMission } from '../data/missions';
import { MissionShell } from '../mission/MissionShell';
import {
  CardSortActivity, MatchPairsActivity, SentenceBuilderActivity,
  ScenePositionActivity, WordChangeActivity,
} from '../activities';
import { NounPilot } from '../learning/NounPilot.jsx';

/** Grade 2 pilot modules — these open their own 5-phase experience. */
const PILOT_MISSION_IDS = new Set(['m-nouns']);

/** Resolve a step activity descriptor to a rendered React element. */
function renderActivity(activity, stepApi) {
  if (!activity) {
    return <p style={{ color: '#6b6886', fontSize: 14, margin: 0 }}>Tap <strong>Next</strong> to continue.</p>;
  }
  const map = {
    cardSort: CardSortActivity,
    matchPairs: MatchPairsActivity,
    sentenceBuilder: SentenceBuilderActivity,
    scenePosition: ScenePositionActivity,
    wordChange: WordChangeActivity,
  };
  const Comp = map[activity.kind];
  if (!Comp) return <p>Unknown activity kind: {activity.kind}</p>;
  return <Comp config={activity} stepApi={stepApi} />;
}

/** Build the mission object expected by MissionShell from a mission data record. */
function buildMission(record) {
  return {
    meta: { world: record.world, title: record.title, subtitle: record.summary },
    steps: record.steps.map((s) => ({
      kind: s.kind,
      text: s.text,
      render: (stepApi) => renderActivity(s.activity, stepApi),
    })),
  };
}

export function MissionsPage({ onExit }) {
  const [activeId, setActiveId] = useState(null);
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const raw = localStorage.getItem('grammar-missions-completed');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });

  const active = activeId ? getMission(activeId) : null;

  const onComplete = () => {
    if (!completedIds.includes(activeId)) {
      const next = [...completedIds, activeId];
      setCompletedIds(next);
      try { localStorage.setItem('grammar-missions-completed', JSON.stringify(next)); } catch {}
    }
    setActiveId(null);
  };

  // Grade 2 pilot modules replace the generic shell with their own 5-phase flow.
  if (active && PILOT_MISSION_IDS.has(active.id)) {
    return (
      <div className="section-wrap">
        <NounPilot onExit={() => { onComplete(); }} />
      </div>
    );
  }

  if (active) {
    return (
      <div className="section-wrap">
        <MissionShell
          mission={buildMission(active)}
          color={active.color}
          onComplete={onComplete}
          onExit={() => setActiveId(null)}
        />
      </div>
    );
  }

  return (
    <div className="section-wrap">
      <div className="mission-landing">
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: '#1b1238' }}>Grammar Missions</h1>
        <p style={{ marginTop: 6, color: '#5d5878', fontSize: 15, maxWidth: 640 }}>
          Twelve mission labs — one per Grammar topic — each with a mini-journey: brief, discover,
          try together, play lab, guided practice, challenge and checkpoint.
          You keep progress across missions in this browser.
        </p>
        <div style={{ marginTop: 10, fontSize: 13, color: '#6b6886' }}>
          <strong style={{ color: '#065f46' }}>{completedIds.length}</strong> of {MISSIONS.length} missions mastered.
          {completedIds.length === MISSIONS.length && <span> 🏆 Grammar Hero!</span>}
        </div>

        <div className="mission-landing-grid">
          {MISSIONS.map((m, i) => {
            const done = completedIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                className="mission-landing-card"
                onClick={() => setActiveId(m.id)}
                style={done ? { borderColor: '#a7f3d0', background: '#fbfffd' } : {}}
              >
                <div className="mission-landing-head">
                  <span className="mission-landing-num" style={{ background: m.color }}>{i + 1}</span>
                  <div>
                    <p className="mission-landing-world">{m.world}</p>
                    <p className="mission-landing-title">{m.title}</p>
                  </div>
                </div>
                <p className="mission-landing-summary">{m.summary}</p>
                <div className="mission-landing-tags">
                  <span className="mission-landing-tag" style={{ background: `${m.color}1a`, color: m.color }}>{m.topic}</span>
                  {m.tags.map((t) => (
                    <span key={t} className="mission-landing-tag">{t}</span>
                  ))}
                  {done && <span className="mission-landing-tag" style={{ background: '#a7f3d0', color: '#065f46' }}>✓ mastered</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
