import { CORE_TOPICS } from '../data/moduleMeta';
import { MasteryBadge } from '../components/MasteryBadge';
import { Icon } from '../components/Icons';

export function FinishPage({ bestScore, lastScore, onPlayAgain }) {
  return (
    <>
      <section className="panel-card no-print" aria-label="Completion badge">
        <div className="completion-wrap">
          <MasteryBadge size={136} />
          <span className="eyebrow is-purple">Badge Earned</span>
          <h1 className="screen-title" style={{ textAlign: 'center' }}>Grammar Explorer Complete!</h1>
          <p style={{ maxWidth: 560, color: 'var(--text-muted)', textAlign: 'center' }}>
            You completed all 12 English grammar lessons, interactive mini-labs, practice sets, and the final exam.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, maxWidth: 640 }}>
            {CORE_TOPICS.map((t) => (
              <span key={t.id} className="eyebrow is-teal" style={{ margin: 0 }}>
                ✓ {t.title}
              </span>
            ))}
          </div>
          <p className="small-label">
            Latest exam: {lastScore !== null ? `${lastScore} / 12` : 'Done'}
            {bestScore !== null ? ` · Best score: ${bestScore} / 12` : ''}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <button type="button" className="btn btn-outline" onClick={() => window.print()}>
              <Icon name="print" size={18} />
              <span>Print Certificate</span>
            </button>
            <button type="button" className="btn btn-primary" onClick={onPlayAgain}>
              <Icon name="retry" size={18} />
              <span>Start Fresh</span>
            </button>
          </div>
        </div>
      </section>

      <div className="certificate-sheet" aria-hidden="true">
        <MasteryBadge size={118} />
        <h1 style={{ fontFamily: 'Nunito, sans-serif', color: '#4C1D95', fontSize: 32, marginTop: 12 }}>
          Grammar Explorer Certificate
        </h1>
        <p style={{ fontSize: 18 }}>Awarded to</p>
        <div className="certificate-line" />
        <p style={{ fontSize: 14, color: '#64748B' }}>(Write your name here)</p>
        <p style={{ fontSize: 17, marginTop: 18 }}>
          for completing all <strong>12 English Grammar Lessons</strong> and the Intellia360 Grammar Exam.
        </p>
      </div>
    </>
  );
}
