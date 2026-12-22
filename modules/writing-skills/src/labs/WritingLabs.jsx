import { useState } from 'react';
import { SceneImage } from '../components/SceneImage';
import { checkOrderedTokens } from '../utils/quizLogic';

/* 1. W-01 Sentence Builder (Tap tiles in order — touch & keyboard friendly!) */
function SentenceBuilderLab() {
  const pool = ['book.', 'The', 'a', 'reads', 'girl'];
  const expected = ['The', 'girl', 'reads', 'a', 'book.'];
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState(null);

  const togglePick = (idx) => {
    setStatus(null);
    setPicked((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const check = () => {
    const words = picked.map((i) => pool[i]);
    setStatus(checkOrderedTokens(words, expected) ? 'ok' : 'retry');
  };

  return (
    <div>
      <p className="small-label">Tap the word tiles in order to build one complete sentence:</p>
      <div className="tile-bank">
        {pool.map((w, i) => {
          const used = picked.includes(i);
          return (
            <button key={`${w}-${i}`} type="button" className={`word-tile ${used ? 'is-used' : ''}`} disabled={used} onClick={() => togglePick(i)}>
              {w}
            </button>
          );
        })}
      </div>
      <div className="tile-drop-line" aria-live="polite">
        {picked.length === 0 ? (
          <span className="small-label">Tap words above to build your sentence here…</span>
        ) : (
          picked.map((idx) => (
            <button key={`p-${idx}`} type="button" className="word-tile is-placed" onClick={() => togglePick(idx)} aria-label={`Remove ${pool[idx]}`}>
              {pool[idx]}
            </button>
          ))
        )}
      </div>
      <div className="lab-pill-row">
        <button type="button" className="btn btn-primary btn-sm" disabled={picked.length !== expected.length} onClick={check}>
          Check Sentence
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => { setPicked([]); setStatus(null); }}>
          Clear Tiles
        </button>
      </div>
      {status === 'ok' ? <div className="exam-callout is-correct">✓ Great! Who (The girl) + Action (reads) + Detail (a book.).</div> : null}
      {status === 'retry' ? <div className="exam-callout is-retry">Not yet — start with capital "The", then "girl", then the action.</div> : null}
    </div>
  );
}

/* 2. W-02 Sentence Completer */
function SentenceCompleterLab() {
  const starters = [
    { start: 'At the bakery, Mum buys', end: 'warm bread and buns.', clue: 'Place clue: bakery' },
    { start: 'Because I feel sleepy, I', end: 'go to bed early.', clue: 'Feeling clue: sleepy' },
    { start: 'Before eating dinner, we', end: 'wash our hands with soap.', clue: 'Time clue: before dinner' },
  ];
  const [idx, setIdx] = useState(0);
  const s = starters[idx];
  return (
    <div>
      <p className="small-label">Tap a clue starter to see how the ending matches:</p>
      <div className="lab-pill-row">
        {starters.map((it, i) => (
          <button key={it.clue} type="button" className={`lab-chip ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
            {it.clue}
          </button>
        ))}
      </div>
      <div className="lab-sentence">
        {s.start} <span className="exam-tag is-teal" style={{ fontSize: 16 }}>{s.end}</span>
      </div>
    </div>
  );
}

/* 3. W-03 Picture Prompts */
function PicturePromptsLab() {
  const [part, setPart] = useState('who');
  const notes = {
    who: 'WHO: A smiling family with parents and two children.',
    what: 'WHAT: Sitting together, sharing sandwiches and fruit.',
    where: 'WHERE: On a picnic mat on the green park grass under shady trees.',
  };
  return (
    <div>
      <p className="small-label">Tap Who, What or Where to collect sentence ideas from this picture:</p>
      <div style={{ maxWidth: 460, margin: '8px auto 12px', borderRadius: 14, overflow: 'hidden', border: '1.5px solid #e2e0f0' }}>
        <SceneImage src="./assets/picnic-scene.jpg" alt="A family having a sunny picnic in the park" />
      </div>
      <div className="lab-pill-row">
        {['who', 'what', 'where'].map((k) => (
          <button key={k} type="button" className={`lab-chip ${part === k ? 'is-active' : ''}`} onClick={() => setPart(k)}>
            {k.toUpperCase()}?
          </button>
        ))}
      </div>
      <div className="lab-sentence" style={{ fontSize: 16.5 }}>{notes[part]}</div>
    </div>
  );
}

/* 4. W-04 Paragraph Frame */
function ParagraphFrameLab() {
  const [picked, setPicked] = useState(null);
  const lines = [
    { id: 'a', text: 'Saturday morning is my favourite time.', ok: false },
    { id: 'b', text: 'I help Dad water our balcony plants.', ok: false },
    { id: 'c', text: 'My uncle drives a green lorry in town.', ok: true },
    { id: 'd', text: 'Watering plants makes me feel calm.', ok: false },
  ];
  return (
    <div>
      <p className="small-label">Spot the ONE sentence that jumps off the topic "Saturday morning":</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
        {lines.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`choice-row ${picked === l.id ? (l.ok ? 'is-correct' : 'is-retry') : ''}`}
            onClick={() => setPicked(l.id)}
          >
            <span>{l.text}</span>
          </button>
        ))}
      </div>
      {picked === 'c' ? <div className="exam-callout is-correct">✓ Yes! The green lorry is about a different topic, so we take it out.</div> : null}
      {picked && picked !== 'c' ? <div className="exam-callout is-retry">Keep looking — that sentence fits the topic well!</div> : null}
    </div>
  );
}

/* 5. W-05 Email Order Builder */
function EmailOrderLab() {
  const parts = [
    { id: 'greeting', label: 'Hi Maya,' },
    { id: 'name', label: 'Ben' },
    { id: 'subject', label: 'Subject: Story Club!' },
    { id: 'closing', label: 'See you soon,' },
    { id: 'body', label: 'Let us meet at the library tomorrow.' },
  ];
  const expected = ['subject', 'greeting', 'body', 'closing', 'name'];
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState(null);

  const toggle = (id) => {
    setStatus(null);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  return (
    <div>
      <p className="small-label">Tap the 5 email parts in order (top to bottom):</p>
      <div className="lab-pill-row">
        {parts.map((pt) => (
          <button key={pt.id} type="button" className={`word-tile ${picked.includes(pt.id) ? 'is-used' : ''}`} disabled={picked.includes(pt.id)} onClick={() => toggle(pt.id)}>
            {pt.label}
          </button>
        ))}
      </div>
      <div className="tile-drop-line" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
        {picked.length === 0 ? <span className="small-label">Tap the parts above in order…</span> : picked.map((id, i) => {
          const item = parts.find((p) => p.id === id);
          return (
            <button key={id} type="button" className="word-tile is-placed" style={{ textAlign: 'left' }} onClick={() => toggle(id)}>
              {i + 1}. {item.label}
            </button>
          );
        })}
      </div>
      <div className="lab-pill-row">
        <button type="button" className="btn btn-primary btn-sm" disabled={picked.length !== 5} onClick={() => setStatus(checkOrderedTokens(picked, expected) ? 'ok' : 'retry')}>
          Check Order
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => { setPicked([]); setStatus(null); }}>Reset</button>
      </div>
      {status === 'ok' ? <div className="exam-callout is-correct">✓ Perfect email order: Subject → Greeting → Body → Closing → Name!</div> : null}
      {status === 'retry' ? <div className="exam-callout is-retry">Try again: start with the Subject line, then Greeting, Body, Closing and Name.</div> : null}
    </div>
  );
}

/* 6. W-06 Short Note Key Facts Picker */
function NoteBuilderLab() {
  const facts = [
    { id: 'who', text: 'Mum,', keep: true },
    { id: 'noise', text: 'I saw a purple kite yesterday.', keep: false },
    { id: 'what', text: 'I am at Mei’s flat', keep: true },
    { id: 'when', text: 'until 4 pm.', keep: true },
    { id: 'from', text: '— Kai', keep: true },
  ];
  const [selected, setSelected] = useState(['who']);
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const hasNoise = selected.includes('noise');
  const complete = ['who', 'what', 'when', 'from'].every((k) => selected.includes(k)) && !hasNoise;

  return (
    <div>
      <p className="small-label">Keep the key facts and leave out extra chatter:</p>
      <div className="lab-pill-row">
        {facts.map((f) => (
          <button key={f.id} type="button" className={`lab-chip ${selected.includes(f.id) ? 'is-active' : ''}`} onClick={() => toggle(f.id)}>
            {f.text}
          </button>
        ))}
      </div>
      <div className="lab-sentence" style={{ fontSize: 16.5 }}>
        {facts.filter((f) => selected.includes(f.id)).map((f) => f.text).join(' ') || 'Tap key facts above…'}
      </div>
      {complete ? <div className="exam-callout is-correct">✓ Short, clear and helpful — zero extra chatter!</div> : null}
      {hasNoise ? <div className="exam-callout is-retry">Tip: Tap off the kite sentence — Mum only needs where, when and who!</div> : null}
    </div>
  );
}

/* 7. W-07 Character vs Place Card */
function PeoplePlaceLab() {
  const [mode, setMode] = useState('person');
  return (
    <div>
      <p className="small-label">Switch cards to upgrade a plain sentence into a vivid one:</p>
      <div className="lab-pill-row">
        <button type="button" className={`lab-chip ${mode === 'person' ? 'is-active' : ''}`} onClick={() => setMode('person')}>Character Card</button>
        <button type="button" className={`lab-chip ${mode === 'place' ? 'is-active' : ''}`} onClick={() => setMode('place')}>Place Card</button>
      </div>
      <div className="lab-sentence" style={{ fontSize: 16.5 }}>
        {mode === 'person' ? (
          <><strong>Plain:</strong> She is nice.<br /><strong>Better:</strong> Priya has curly hair, wears a yellow jacket, and kindly helps classmates.</>
        ) : (
          <><strong>Plain:</strong> The park is good.<br /><strong>Better:</strong> The sunny park has tall shady trees, singing birds and cool breezes.</>
        )}
      </div>
    </div>
  );
}

/* 8. W-08 Daily Routine Clock */
function RoutineTimelineLab() {
  const steps = [
    { time: '7:00 am', word: 'First,', line: 'I wake up and brush my teeth.' },
    { time: '7:45 am', word: 'Next,', line: 'I eat warm toast for breakfast.' },
    { time: '3:30 pm', word: 'Then,', line: 'I finish my homework after school.' },
    { time: '9:00 pm', word: 'Finally,', line: 'I read a story and sleep.' },
  ];
  const [idx, setIdx] = useState(0);
  return (
    <div>
      <p className="small-label">Tap each clock time to walk through a day in present simple:</p>
      <div className="lab-pill-row">
        {steps.map((st, i) => (
          <button key={st.time} type="button" className={`lab-chip ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
            {st.time}
          </button>
        ))}
      </div>
      <div className="lab-sentence">
        <span className="exam-tag">{steps[idx].word}</span> {steps[idx].line}
      </div>
    </div>
  );
}

/* 9. W-09 Memory Card Present → Past */
function MemoryCardLab() {
  const [past, setPast] = useState(false);
  return (
    <div>
      <p className="small-label">Toggle to turn a sentence into a past memory:</p>
      <div className="lab-pill-row">
        <button type="button" className={`lab-chip ${!past ? 'is-active' : ''}`} onClick={() => setPast(false)}>Today (Present)</button>
        <button type="button" className={`lab-chip ${past ? 'is-active' : ''}`} onClick={() => setPast(true)}>Last Sunday (Past)</button>
      </div>
      <div className="lab-sentence" style={{ fontSize: 17 }}>
        {past
          ? 'Last Sunday, we went to the park, saw swans and felt joyful.'
          : 'Today, we go to the park, see swans and feel joyful.'}
      </div>
    </div>
  );
}

/* 10. W-10 Story Sequencer */
function StorySequencerLab() {
  const cards = [
    { id: 'mid', label: 'Suddenly, rain drops fell on the mat.' },
    { id: 'end', label: 'In the end, they laughed under the shelter.' },
    { id: 'beg', label: 'One sunny morning, they spread a picnic mat.' },
  ];
  const expected = ['beg', 'mid', 'end'];
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState(null);
  const toggle = (id) => {
    setStatus(null);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };
  return (
    <div>
      <p className="small-label">Tap the 3 story frames in order (Beginning → Middle → End):</p>
      <div className="story-seq-grid">
        {cards.map((c) => {
          const pos = picked.indexOf(c.id);
          return (
            <button key={c.id} type="button" className={`story-seq-card ${pos !== -1 ? 'is-selected' : ''}`} onClick={() => toggle(c.id)}>
              <span className="exam-tag">{pos !== -1 ? `Step ${pos + 1}` : 'Tap'}</span>
              <span>{c.label}</span>
            </button>
          );
        })}
      </div>
      <div className="lab-pill-row">
        <button type="button" className="btn btn-primary btn-sm" disabled={picked.length !== 3} onClick={() => setStatus(checkOrderedTokens(picked, expected) ? 'ok' : 'retry')}>
          Check Story Order
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => { setPicked([]); setStatus(null); }}>Reset</button>
      </div>
      {status === 'ok' ? <div className="exam-callout is-correct">✓ Smooth story! Beginning → Surprise → Happy Ending!</div> : null}
      {status === 'retry' ? <div className="exam-callout is-retry">Not quite — start with "One sunny morning", then "Suddenly", then "In the end".</div> : null}
    </div>
  );
}

/* 11. W-11 Proofread Detective */
function ProofreadDetectiveLab() {
  const [fixed, setFixed] = useState({ start: false, i: false, spelling: false, stop: false });
  const allFixed = Object.values(fixed).every(Boolean);
  return (
    <div>
      <p className="small-label">Tap each highlighted mistake to fix the note:</p>
      <div className="lab-sentence">
        <button type="button" className={`swap-token ${fixed.start ? 'is-swapped' : ''}`} onClick={() => setFixed((f) => ({ ...f, start: !f.start }))}>
          {fixed.start ? 'On' : 'on'}
        </button>{' '}
        Monday, my{' '}
        <button type="button" className={`swap-token ${fixed.spelling ? 'is-swapped' : ''}`} onClick={() => setFixed((f) => ({ ...f, spelling: !f.spelling }))}>
          {fixed.spelling ? 'friend' : 'frend'}
        </button>{' '}
        and{' '}
        <button type="button" className={`swap-token ${fixed.i ? 'is-swapped' : ''}`} onClick={() => setFixed((f) => ({ ...f, i: !f.i }))}>
          {fixed.i ? 'I' : 'i'}
        </button>{' '}
        walked to school
        <button type="button" className={`swap-token ${fixed.stop ? 'is-swapped' : ''}`} onClick={() => setFixed((f) => ({ ...f, stop: !f.stop }))}>
          {fixed.stop ? '.' : '?'}
        </button>
      </div>
      {allFixed ? <div className="exam-callout is-correct">✓ Detective work complete! Every capital, spelling and full stop is fixed!</div> : null}
    </div>
  );
}

/* 12. W-12 Word Upgrade & Connector Bridges */
function UpgradeWriterLab() {
  const [conn, setConn] = useState('because');
  const lines = {
    and: 'I finished my drawing and showed it to Mum.',
    but: 'I wanted to play football, but it started raining.',
    because: 'I brought my umbrella because the sky looked dark.',
    so: 'The sky looked dark, so I brought my umbrella.',
  };
  return (
    <div>
      <p className="small-label">Tap each connector bridge to see how the meaning changes:</p>
      <div className="lab-pill-row">
        {Object.keys(lines).map((k) => (
          <button key={k} type="button" className={`lab-chip ${conn === k ? 'is-active' : ''}`} onClick={() => setConn(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="lab-sentence" style={{ fontSize: 17 }}>{lines[conn]}</div>
    </div>
  );
}

export function WritingLab({ type }) {
  switch (type) {
    case 'sentence-builder': return <SentenceBuilderLab />;
    case 'sentence-completer': return <SentenceCompleterLab />;
    case 'picture-prompts': return <PicturePromptsLab />;
    case 'paragraph-frame': return <ParagraphFrameLab />;
    case 'email-order': return <EmailOrderLab />;
    case 'note-builder': return <NoteBuilderLab />;
    case 'people-place-card': return <PeoplePlaceLab />;
    case 'routine-timeline': return <RoutineTimelineLab />;
    case 'memory-card': return <MemoryCardLab />;
    case 'story-sequencer': return <StorySequencerLab />;
    case 'proofread-detective': return <ProofreadDetectiveLab />;
    case 'upgrade-writer': return <UpgradeWriterLab />;
    default: return <SentenceBuilderLab />;
  }
}
