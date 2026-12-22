/**
 * LearningPhaseShell — the 5-phase chrome that wraps the Nouns pilot
 * (Discover → Understand → Try → Play → Challenge).
 *
 * The shell owns: header, phase progress bar, the Back/Next footer, and
 * "phase complete" bookkeeping (via nounProgress). It does NOT dictate
 * what a phase renders — each Phase component gets:
 *   { onPhaseComplete(), onRequestNext(), onRequestBack() }
 */

import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icons.jsx';
import { markPhaseComplete, loadNounProgress } from '../utils/nounProgress.js';
import { NOUN_PHASES, NOUN_MODULE_META } from '../data/nounLearningData.js';
import '../components/nouns/nouns.css';

export function LearningPhaseShell({ children, onExit, phaseById }) {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [phaseDone, setPhaseDone] = useState(() => loadNounProgress().phasesCompleted || []);
  const bodyRef = useRef(null);

  const phase = NOUN_PHASES[phaseIdx];

  useEffect(() => {
    bodyRef.current?.scrollTo?.({ top: 0, behavior: 'smooth' });
  }, [phaseIdx]);

  const complete = (id) => {
    if (!phaseDone.includes(id)) {
      const next = [...phaseDone, id];
      setPhaseDone(next);
      markPhaseComplete(id);
    }
  };
  const goNext = () => { if (phaseIdx < NOUN_PHASES.length - 1) setPhaseIdx((i) => i + 1); };
  const goBack = () => { if (phaseIdx > 0) setPhaseIdx((i) => i - 1); };
  const goTo = (idx) => setPhaseIdx(idx);

  const PhaseComponent = phaseById[phase.id];

  return (
    <div className="lp-shell">
      <header
        className="lp-header"
        style={{ background: `linear-gradient(135deg, ${phase.color} 0%, ${shade(phase.color, -20)} 100%)` }}
      >
        <div className="lp-header-inner">
          <div>
            <h2 className="lp-header-title">{NOUN_MODULE_META.title} · {phase.title}</h2>
            <p className="lp-header-sub">Grade 2 · {phase.short}</p>
          </div>
          <button type="button" className="lp-exit" onClick={onExit} aria-label="Exit module">
            <Icon name="back" size={14} /> Back
          </button>
        </div>
      </header>

      <nav className="lp-phases" aria-label="Learning phases">
        {NOUN_PHASES.map((p, i) => {
          const isActive = i === phaseIdx;
          const isDone = phaseDone.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              className={`lp-phase-pill${isActive ? ' is-active' : ''}${!isActive && isDone ? ' is-done' : ''}`}
              style={isActive ? { ['--phase-color']: p.color } : {}}
              onClick={() => goTo(i)}
              aria-current={isActive}
            >
              <span className="lp-phase-num">{i + 1}</span>
              <span>{p.short}</span>
              <span aria-hidden>{p.icon}</span>
            </button>
          );
        })}
      </nav>

      <div className="lp-body" ref={bodyRef}>
        {PhaseComponent
          ? <PhaseComponent
              onPhaseComplete={() => complete(phase.id)}
              onRequestNext={goNext}
              onRequestBack={goBack}
              color={phase.color}
            />
          : <p>Phase {phase.id} not implemented.</p>
        }
        {children}
      </div>

      <div className="lp-footer">
        <button type="button" className="lp-btn lp-btn-ghost" onClick={goBack} disabled={phaseIdx === 0}>
          <Icon name="back" size={14} /> Back
        </button>
        <span style={{ fontSize: 13, color: '#6b6886', fontWeight: 700 }}>
          Phase {phaseIdx + 1} of {NOUN_PHASES.length}
        </span>
        {phaseIdx < NOUN_PHASES.length - 1 ? (
          <button type="button" className="lp-btn lp-btn-primary" onClick={goNext} style={{ background: phase.color }}>
            Next <Icon name="next" size={14} />
          </button>
        ) : (
          <button type="button" className="lp-btn lp-btn-primary" onClick={onExit} style={{ background: '#10b981' }}>
            Finish lesson <Icon name="check" size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

function shade(hex, pct) {
  const c = hex.replace('#','');
  const r = parseInt(c.slice(0,2),16), g = parseInt(c.slice(2,4),16), b = parseInt(c.slice(4,6),16);
  const f = (v) => Math.max(0, Math.min(255, v + Math.round((v*pct)/100)));
  return `#${[f(r),f(g),f(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}`;
}
