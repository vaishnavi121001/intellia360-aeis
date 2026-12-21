import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EXPLORE_TABS } from '../data/exploreActivities.js';
import ClueHighlightActivity from '../activities/ClueHighlightActivity.jsx';
import SequenceSorterActivity from '../activities/SequenceSorterActivity.jsx';
import DescriptionMatcherActivity from '../activities/DescriptionMatcherActivity.jsx';
import InboxNoticeInspector from '../activities/InboxNoticeInspector.jsx';

export default function StageE_ExploreZone({ completedExplore = [], muted, onCompleteActivity, onNextStage }) {
  const [tabIdx, setTabIdx] = useState(0);
  const current = EXPLORE_TABS[tabIdx];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="learn-card" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#0f766e', textTransform: 'uppercase' }}>
              Interactive Learning Zone · No Score Pressure
            </div>
            <h2 className="lesson-heading">Explore Reading by Doing</h2>
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-muted)' }}>
            Explored: {completedExplore.length} / {EXPLORE_TABS.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {EXPLORE_TABS.map((act, idx) => {
            const active = idx === tabIdx;
            const done = completedExplore.includes(act.id);
            return (
              <button
                key={act.id}
                type="button"
                className={`stage-pill ${active ? 'is-active' : done ? 'is-done' : ''}`}
                onClick={() => setTabIdx(idx)}
              >
                <span>{done && !active ? '✓' : '🔍'}</span>
                <span>{act.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {current.type === 'clue-highlight' && (
        <ClueHighlightActivity activity={current} muted={muted} onComplete={onCompleteActivity} />
      )}
      {current.type === 'sequence-order' && (
        <SequenceSorterActivity activity={current} muted={muted} onComplete={onCompleteActivity} />
      )}
      {current.type === 'description-match' && (
        <DescriptionMatcherActivity activity={current} muted={muted} onComplete={onCompleteActivity} />
      )}
      {current.type === 'inbox-inspector' && (
        <InboxNoticeInspector activity={current} muted={muted} onComplete={onCompleteActivity} />
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-main" onClick={onNextStage}>
          <span>Next: Guided Practice (All 11 Skills)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
