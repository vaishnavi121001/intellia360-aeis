import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { GAMES_META } from '../data/gamesData.js';
import DetectiveGame from '../activities/DetectiveGame.jsx';
import MailroomSorterGame from '../activities/MailroomSorterGame.jsx';

export default function StageG_Games({ gamesCompleted = [], muted, onCompleteGame, onNextStage }) {
  const [activeGame, setActiveGame] = useState(GAMES_META[0].id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="learn-card" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
              Challenge Zone · Apply Your Reading Skills
            </div>
            <h2 className="lesson-heading">Reading Games (No Stressful Timers!)</h2>
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-muted)' }}>
            Games Played: {gamesCompleted.length} / {GAMES_META.length}
          </span>
        </div>

        <div className="grid-2" style={{ gap: 12 }}>
          {GAMES_META.map((g) => {
            const active = g.id === activeGame;
            const done = gamesCompleted.includes(g.id);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGame(g.id)}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderRadius: 16,
                  border: active ? `2.5px solid ${g.color}` : '1.5px solid var(--color-line)',
                  background: active ? `${g.color}12` : '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span style={{ fontSize: 30 }}>{g.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 17, color: 'var(--color-ink)' }}>
                    {g.title} {done ? '✓' : ''}
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--color-muted)' }}>{g.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeGame === 'detective-game' ? (
        <DetectiveGame muted={muted} onComplete={onCompleteGame} />
      ) : (
        <MailroomSorterGame muted={muted} onComplete={onCompleteGame} />
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextStage}>
          <span>Next: Final Check (10 Questions)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
