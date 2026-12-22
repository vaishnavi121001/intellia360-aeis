import { useState } from 'react';
import { LISTENING_MISSIONS, getListeningMission } from '../../data/missions.js';
import { MissionShell } from '../../mission/MissionShell.jsx';
import { MapNavigatorActivity, TicketDeskActivity, ConversationCafeActivity } from '../../activities-missions';

function renderStep(step, mission) {
  return (stepApi) => {
    if (!step.activityKind) {
      return <p style={{ color: '#5d5878', fontSize: 14, margin: 0 }}>Tap <strong>Next</strong> to continue.</p>;
    }
    const k = mission.activity.kind;
    if (k === 'navigator') return <MapNavigatorActivity config={mission.activity} stepApi={stepApi} />;
    if (k === 'ticket') return <TicketDeskActivity config={mission.activity} stepApi={stepApi} />;
    if (k === 'cafe') return <ConversationCafeActivity config={mission.activity} stepApi={stepApi} />;
    return <p>Unknown.</p>;
  };
}

function build(r) {
  return {
    meta: { world: r.world, title: r.title, subtitle: r.summary },
    steps: r.steps.map((s) => ({ kind: s.kind, text: s.text, render: renderStep(s, r) })),
  };
}

export default function Missions({ onExit }) {
  const [activeId, setActiveId] = useState(null);
  const [completed, setCompleted] = useState(() => {
    try { const raw = localStorage.getItem('listening-missions-completed'); return raw ? JSON.parse(raw) : []; }
    catch { return []; }
  });

  const active = activeId ? getListeningMission(activeId) : null;
  const onComplete = () => {
    if (!completed.includes(activeId)) {
      const next = [...completed, activeId];
      setCompleted(next);
      try { localStorage.setItem('listening-missions-completed', JSON.stringify(next)); } catch {}
    }
    setActiveId(null);
  };

  if (active) {
    return (
      <div className="container-page" style={{ padding: '24px 0 60px' }}>
        <MissionShell mission={build(active)} color={active.color} onComplete={onComplete} onExit={() => setActiveId(null)} />
      </div>
    );
  }

  return (
    <div className="container-page" style={{ padding: '24px 0 60px' }}>
      <div className="mission-landing">
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: '#1b1238' }}>Listening Missions</h1>
        <p style={{ marginTop: 6, color: '#5d5878', fontSize: 15, maxWidth: 640 }}>
          Three audio missions where you listen, then act — follow a route, fill a ticket, or order a chat.
          Audio plays through your device speakers using the browser&apos;s voice.
        </p>
        <div style={{ marginTop: 10, fontSize: 13, color: '#6b6886' }}>
          <strong style={{ color: '#065f46' }}>{completed.length}</strong> of {LISTENING_MISSIONS.length} missions mastered.
        </div>
        <div className="mission-landing-grid">
          {LISTENING_MISSIONS.map((m, i) => {
            const done = completed.includes(m.id);
            return (
              <button key={m.id} type="button" className="mission-landing-card" onClick={() => setActiveId(m.id)}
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
