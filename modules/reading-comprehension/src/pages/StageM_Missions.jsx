import { useState } from 'react';
import { READING_MISSIONS, getReadingMission } from '../data/missions.js';
import { MissionShell } from '../mission/MissionShell.jsx';
import { BigIdeaTreeActivity, QuestionWordScannerActivity, StoryStripRepairActivity } from '../activities-missions';

function renderStepBody(step, mission) {
  return (stepApi) => {
    if (!step.activityKind) {
      return (
        <p style={{ color: '#5d5878', fontSize: 14, margin: 0 }}>
          Tap <strong>Next</strong> to continue.
        </p>
      );
    }
    const kind = mission.activity.kind;
    const config = { ...mission.activity, passage: mission.passage };
    if (kind === 'tree') return <BigIdeaTreeActivity config={config} stepApi={stepApi} />;
    if (kind === 'scanner') return <QuestionWordScannerActivity config={config} stepApi={stepApi} />;
    if (kind === 'strip') return <StoryStripRepairActivity config={config} stepApi={stepApi} />;
    return <p>Unknown activity.</p>;
  };
}

function buildMission(record) {
  return {
    meta: { world: record.world, title: record.title, subtitle: record.summary },
    steps: record.steps.map((s) => ({ kind: s.kind, text: s.text, render: renderStepBody(s, record) })),
  };
}

export default function StageM_Missions({ onExit }) {
  const [activeId, setActiveId] = useState(null);
  const [completedIds, setCompletedIds] = useState(() => {
    try { const raw = localStorage.getItem('reading-missions-completed'); return raw ? JSON.parse(raw) : []; }
    catch { return []; }
  });

  const active = activeId ? getReadingMission(activeId) : null;

  const onComplete = () => {
    if (!completedIds.includes(activeId)) {
      const next = [...completedIds, activeId];
      setCompletedIds(next);
      try { localStorage.setItem('reading-missions-completed', JSON.stringify(next)); } catch {}
    }
    setActiveId(null);
  };

  if (active) {
    return (
      <div className="container-page" style={{ padding: '24px 0 60px' }}>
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
    <div className="container-page" style={{ padding: '24px 0 60px' }}>
      <div className="mission-landing">
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: '#1b1238' }}>Reading Missions</h1>
        <p style={{ marginTop: 6, color: '#5d5878', fontSize: 15, maxWidth: 640 }}>
          Three skill-linked mission labs — each follows the 8-step journey (brief, discover, try, play, guided, challenge, checkpoint, celebrate).
        </p>
        <div style={{ marginTop: 10, fontSize: 13, color: '#6b6886' }}>
          <strong style={{ color: '#065f46' }}>{completedIds.length}</strong> of {READING_MISSIONS.length} missions mastered.
        </div>
        <div className="mission-landing-grid">
          {READING_MISSIONS.map((m, i) => {
            const done = completedIds.includes(m.id);
            return (
              <button key={m.id} type="button" className="mission-landing-card"
                onClick={() => setActiveId(m.id)}
                style={done ? { borderColor: '#a7f3d0', background: '#fbfffd' } : {}}>
                <div className="mission-landing-head">
                  <span className="mission-landing-num" style={{ background: m.color }}>{i + 1}</span>
                  <div>
                    <p className="mission-landing-world">{m.world}</p>
                    <p className="mission-landing-title">{m.title}</p>
                  </div>
                </div>
                <p className="mission-landing-summary">{m.summary}</p>
                <div className="mission-landing-tags">
                  <span className="mission-landing-tag" style={{ background: `${m.color}1a`, color: m.color }}>{m.skill}</span>
                  {m.tags.map((t) => <span key={t} className="mission-landing-tag">{t}</span>)}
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
