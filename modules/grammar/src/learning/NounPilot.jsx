/**
 * NounPilot — the Grade 2 Nouns module.
 * Wires the 5 phase components into the LearningPhaseShell.
 */

import { LearningPhaseShell } from './LearningPhaseShell.jsx';
import { DiscoveryPhase }       from './DiscoveryPhase.jsx';
import { ConceptPhase }         from './ConceptPhase.jsx';
import { GuidedPracticePhase }  from './GuidedPracticePhase.jsx';
import { GamePhase }            from './GamePhase.jsx';
import { ChallengePhase }       from './ChallengePhase.jsx';

export function NounPilot({ onExit }) {
  return (
    <LearningPhaseShell
      onExit={onExit}
      phaseById={{
        discover:   DiscoveryPhase,
        understand: ConceptPhase,
        guided:     GuidedPracticePhase,
        play:       GamePhase,
        challenge:  ChallengePhase,
      }}
    />
  );
}
