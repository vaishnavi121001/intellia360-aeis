import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check, Lightbulb, Sparkles } from 'lucide-react';
import './mission.css';

/**
 * Reading-side Mission Shell — mirrors the Grammar app's shell but uses
 * lucide-react icons (already loaded by the Reading app).
 *
 * See modules/grammar/src/mission/MissionShell.jsx for the full step contract.
 */
export function MissionShell({ mission, onComplete, onExit, color = '#6a3cf0' }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [stepStatus, setStepStatus] = useState({});
  const [hint, setHint] = useState('');
  const [info, setInfo] = useState('');
  const wrapRef = useRef(null);

  const step = mission.steps[stepIdx];
  const isLast = stepIdx === mission.steps.length - 1;
  const passedCount = Object.values(stepStatus).filter((s) => s === 'passed').length;

  useEffect(() => {
    setHint(''); setInfo('');
    wrapRef.current?.scrollTo?.({ top: 0, behavior: 'smooth' });
  }, [stepIdx]);

  const stepApi = {
    color, isCurrent: true,
    onPass: (msg) => { setStepStatus((s) => ({ ...s, [stepIdx]: 'passed' })); if (msg) setInfo(msg); },
    onFail: (msg) => { setStepStatus((s) => ({ ...s, [stepIdx]: 'tried' })); if (msg) setHint(msg); },
    setHint, setInfo,
  };

  const next = () => { if (isLast) { onComplete?.({ passed: passedCount }); return; } setStepIdx((i) => i + 1); };
  const prev = () => { if (stepIdx > 0) setStepIdx((i) => i - 1); };

  const KIND_LABEL = {
    brief: 'Mission brief', discover: 'Discover', tryTogether: 'Try together',
    play: 'Play lab', guided: 'Guided practice', challenge: 'Challenge',
    checkpoint: 'Checkpoint', celebrate: 'Celebrate',
  };

  return (
    <div className="mission-shell" ref={wrapRef}>
      <div className="mission-header" style={{ background: `linear-gradient(135deg, ${color} 0%, ${shade(color, -20)} 100%)` }}>
        <div className="mission-header-inner">
          <div>
            <div className="mission-world">{mission.meta.world}</div>
            <h2 className="mission-title">{mission.meta.title}</h2>
            {mission.meta.subtitle && <p className="mission-subtitle">{mission.meta.subtitle}</p>}
          </div>
          <button type="button" className="mission-exit" onClick={onExit} aria-label="Exit mission">
            <ArrowLeft size={14} /> Back
          </button>
        </div>
      </div>

      <div className="mission-steps">
        {mission.steps.map((s, i) => {
          const status = stepStatus[i];
          const isActive = i === stepIdx;
          return (
            <button
              key={i} type="button"
              className={`mission-step-pill${isActive ? ' is-active' : ''}${status === 'passed' ? ' is-passed' : ''}`}
              onClick={() => setStepIdx(i)} aria-current={isActive}
              style={isActive ? { borderColor: color, color } : {}}
            >
              <span className="mission-step-num">{i + 1}</span>
              <span className="mission-step-label">{KIND_LABEL[s.kind]}</span>
              {status === 'passed' && <Check size={12} />}
            </button>
          );
        })}
      </div>

      <div className="mission-body">
        <div className="mission-instruction">
          <span className="mission-kind-chip" style={{ backgroundColor: `${color}1a`, color }}>{KIND_LABEL[step.kind]}</span>
          <p>{step.text}</p>
        </div>
        <div className="mission-step-body">{step.render(stepApi)}</div>
        {(hint || info) && (
          <div className={`mission-feedback${info ? ' is-info' : ' is-hint'}`}>
            {info ? <Sparkles size={16} /> : <Lightbulb size={16} />}
            <span>{info || hint}</span>
          </div>
        )}
      </div>

      <div className="mission-footer">
        <button type="button" className="mission-btn mission-btn-ghost" onClick={prev} disabled={stepIdx === 0}>
          <ArrowLeft size={14} /> Back
        </button>
        <div className="mission-progress-text">Step {stepIdx + 1} of {mission.steps.length}</div>
        <button type="button" className="mission-btn mission-btn-primary" onClick={next} style={{ background: color }}>
          {isLast ? 'Finish mission' : 'Next'} <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

function shade(hex, pct) {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  const f = (v) => Math.max(0, Math.min(255, v + Math.round((v * pct) / 100)));
  return `#${[f(r), f(g), f(b)].map((x) => x.toString(16).padStart(2, '0')).join('')}`;
}
