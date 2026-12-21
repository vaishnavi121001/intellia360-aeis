import { useState } from 'react';
import { SceneImage } from '../components/SceneImage';

/* 1. NOUN LAB: 5-Type Explorer + Singular→Plural Flipper */
function NounLab() {
  const samples = [
    { word: 'park', type: 'Common Noun', note: 'General name of any everyday place.' },
    { word: 'Singapore', type: 'Proper Noun', note: 'Special name of one country (capital S!).' },
    { word: 'team', type: 'Collective Noun', note: 'Group of players counted as one.' },
    { word: 'kindness', type: 'Abstract Noun', note: 'A feeling/quality you cannot touch.' },
    { word: 'gold', type: 'Material Noun', note: 'Substance things are made from.' },
    { word: 'child → children', type: 'Special Plural', note: 'Irregular plural — changes spelling!' },
  ];
  const [idx, setIdx] = useState(0);
  const s = samples[idx];
  return (
    <div>
      <p className="small-label">Tap any noun card to reveal its exact type:</p>
      <div className="lab-pill-row">
        {samples.map((it, i) => (
          <button key={it.word} type="button" className={`lab-chip ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
            {it.word}
          </button>
        ))}
      </div>
      <div className="lab-sentence">
        <span className="exam-tag">{s.type}</span>
        <div style={{ marginTop: 8 }}>{s.word} — <span className="small-label">{s.note}</span></div>
      </div>
    </div>
  );
}

/* 2. PRONOUN LAB: Swap repeated names + Near/Far Demonstrative Pointer */
function PronounLab() {
  const [swaps, setSwaps] = useState({ a: false, b: false, c: false });
  const [demo, setDemo] = useState('this');
  const demos = {
    this: 'This is my red apple. (1 item, NEAR me)',
    these: 'These are sweet grapes. (2+ items, NEAR me)',
    that: 'That is a flying kite. (1 item, FAR away)',
    those: 'Those are bright stars. (2+ items, FAR away)',
  };
  return (
    <div>
      <p className="small-label">Tap each repeated name to replace it with a pronoun:</p>
      <div className="lab-sentence">
        Ravi packed{' '}
        <button type="button" className={`swap-token ${swaps.a ? 'is-swapped' : ''}`} onClick={() => setSwaps((s) => ({ ...s, a: !s.a }))}>
          {swaps.a ? 'his' : 'Ravi’s'}
        </button>{' '}
        bag because{' '}
        <button type="button" className={`swap-token ${swaps.b ? 'is-swapped' : ''}`} onClick={() => setSwaps((s) => ({ ...s, b: !s.b }))}>
          {swaps.b ? 'he' : 'Ravi'}
        </button>{' '}
        found{' '}
        <button type="button" className={`swap-token ${swaps.c ? 'is-swapped' : ''}`} onClick={() => setSwaps((s) => ({ ...s, c: !s.c }))}>
          {swaps.c ? 'his' : 'Ravi’s'}
        </button>{' '}
        cap.
      </div>
      <p className="small-label" style={{ marginTop: 12 }}>Point Near vs Far (Demonstrative Pronouns):</p>
      <div className="lab-pill-row">
        {Object.keys(demos).map((k) => (
          <button key={k} type="button" className={`lab-chip ${demo === k ? 'is-active' : ''}`} onClick={() => setDemo(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="lab-sentence" style={{ fontSize: 16.5 }}>{demos[demo]}</div>
    </div>
  );
}

/* 3. VERB LAB: Helping Verb + Main Verb Team Spotlight */
function VerbLab() {
  const rows = [
    { sub: 'Mei', help: 'is', main: 'reading', end: 'a comic book.' },
    { sub: 'The birds', help: 'are', main: 'singing', end: 'in the tree.' },
    { sub: 'We', help: 'were', main: 'walking', end: 'home safely.' },
    { sub: 'Siti', help: 'can', main: 'play', end: 'the piano well.' },
    { sub: 'Omar', help: 'will', main: 'visit', end: 'his aunt soon.' },
  ];
  const [idx, setIdx] = useState(0);
  const r = rows[idx];
  return (
    <div>
      <p className="small-label">Tap any sentence to see its Helping Verb + Main Verb team:</p>
      <div className="lab-pill-row">
        {rows.map((row, i) => (
          <button key={row.sub} type="button" className={`lab-chip ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
            {row.sub} {row.help} {row.main}
          </button>
        ))}
      </div>
      <div className="lab-sentence">
        {r.sub}{' '}
        <span className="exam-tag is-amber" style={{ fontSize: 16 }}>{r.help} (helping)</span>{' '}
        <span className="exam-tag" style={{ fontSize: 16 }}>{r.main} (main)</span>{' '}
        {r.end}
      </div>
    </div>
  );
}

/* 4. ADJECTIVE LAB: Quality / Quantity / Number Switcher */
function AdjectiveLab() {
  const [mode, setMode] = useState('quality');
  const map = {
    quality: { label: 'Quality (What kind?)', text: 'The brave firefighter saved a tiny golden puppy.' },
    quantity: { label: 'Quantity (How much? Uncountable)', text: 'Please pour some cold milk and add a little sugar.' },
    number: { label: 'Number (How many? Countable)', text: 'Three smiling runners won the first three trophies.' },
  };
  return (
    <div>
      <SceneImage src="./assets/compare-scene.jpg" alt="Three shiny trophies" className="scene-banner" />
      <div className="lab-pill-row" style={{ marginTop: 12 }}>
        {Object.keys(map).map((k) => (
          <button key={k} type="button" className={`lab-chip ${mode === k ? 'is-active' : ''}`} onClick={() => setMode(k)}>
            {k.charAt(0).toUpperCase() + k.slice(1)}
          </button>
        ))}
      </div>
      <div className="lab-sentence">
        <span className="exam-tag is-teal" style={{ marginBottom: 6 }}>{map[mode].label}</span>
        <div>{map[mode].text}</div>
      </div>
    </div>
  );
}

/* 5. ADVERB LAB: How / When / Where Builder */
function AdverbLab() {
  const choices = {
    manner: ['slowly', 'happily', 'quietly', 'well'],
    time: ['yesterday', 'early', 'tomorrow', 'soon'],
    place: ['outside', 'here', 'upstairs', 'everywhere'],
  };
  const [kind, setKind] = useState('manner');
  const [word, setWord] = useState('slowly');
  const pickKind = (k) => { setKind(k); setWord(choices[k][0]); };

  return (
    <div>
      <p className="small-label">Switch between How, When and Where to see how the adverb adds detail:</p>
      <div className="lab-pill-row">
        <button type="button" className={`lab-chip ${kind === 'manner' ? 'is-active' : ''}`} onClick={() => pickKind('manner')}>Manner (How?)</button>
        <button type="button" className={`lab-chip ${kind === 'time' ? 'is-active' : ''}`} onClick={() => pickKind('time')}>Time (When?)</button>
        <button type="button" className={`lab-chip ${kind === 'place' ? 'is-active' : ''}`} onClick={() => pickKind('place')}>Place (Where?)</button>
      </div>
      <div className="lab-pill-row">
        {choices[kind].map((w) => (
          <button key={w} type="button" className={`lab-chip ${word === w ? 'is-active' : ''}`} onClick={() => setWord(w)}>
            {w}
          </button>
        ))}
      </div>
      <div className="lab-sentence">
        The children played <mark className="clue-pill">{word}</mark>.
      </div>
    </div>
  );
}

/* 6. ARTICLES LAB: Sound-First A / An / The Checker */
function ArticlesLab() {
  const items = [
    { word: 'apple', art: 'an', why: 'Starts with vowel sound “a”.' },
    { word: 'book', art: 'a', why: 'Starts with consonant sound “b”.' },
    { word: 'hour', art: 'an', why: 'Silent “h” → starts with vowel sound “ow”!' },
    { word: 'uniform', art: 'a', why: 'Starts with consonant sound “yoo”!' },
    { word: 'sun', art: 'the', why: 'There is only one sun (unique!).' },
    { word: 'orange', art: 'an', why: 'Starts with vowel sound “o”.' },
  ];
  const [idx, setIdx] = useState(0);
  const it = items[idx];
  return (
    <div>
      <p className="small-label">Tap any word to hear/see which article wins — focus on the SOUND:</p>
      <div className="lab-pill-row">
        {items.map((row, i) => (
          <button key={row.word} type="button" className={`lab-chip ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
            {row.word}
          </button>
        ))}
      </div>
      <div className="lab-sentence">
        <strong style={{ color: 'var(--purple-primary)', fontSize: 22 }}>{it.art} {it.word}</strong>
        <div className="small-label" style={{ marginTop: 6 }}>{it.why}</div>
      </div>
    </div>
  );
}

/* 7. PREPOSITION LAB: Cutaway Room Marker Mover */
function PrepositionLab() {
  const spots = [
    { id: 'on', label: 'on the desk', x: 50, y: 55, note: 'Touching the flat surface.' },
    { id: 'under', label: 'under the desk', x: 49, y: 79, note: 'Directly below the tabletop.' },
    { id: 'between', label: 'between shelf & desk', x: 27, y: 69, note: 'In the middle of two objects.' },
    { id: 'beside', label: 'beside the chair', x: 69, y: 72, note: 'Right next to the teal chair.' },
    { id: 'sofa', label: 'on the sofa', x: 83, y: 62, note: 'Resting on the blue sofa.' },
  ];
  const [active, setActive] = useState(spots[0]);
  return (
    <div>
      <p className="small-label">Tap a preposition to move the marker inside the study room:</p>
      <div className="preposition-stage">
        <SceneImage src="./assets/prepositions-scene.jpg" alt="Study room with bookshelf, box, desk, chair and sofa" />
        <div className="prep-marker" style={{ left: `${active.x}%`, top: `${active.y}%` }} aria-hidden="true">●</div>
      </div>
      <div className="lab-pill-row" style={{ marginTop: 12 }}>
        {spots.map((s) => (
          <button key={s.id} type="button" className={`lab-chip ${active.id === s.id ? 'is-active' : ''}`} onClick={() => setActive(s)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="lab-sentence" style={{ fontSize: 16.5 }}>
        The marker is <strong>{active.label}</strong>. — <span className="small-label">{active.note}</span>
      </div>
    </div>
  );
}

/* 8. CONJUNCTION LAB: Simple 5-Word Bridge (and, but, or, because, so) */
function ConjunctionLab() {
  const bridges = [
    { w: 'and', a: 'I packed apples', b: 'bananas.', label: 'Adds two ideas (+)' },
    { w: 'but', a: 'The box is small,', b: 'it is heavy.', label: 'Opposite surprise (↔)' },
    { w: 'or', a: 'Would you like milk', b: 'juice?', label: 'Shows a choice (?)' },
    { w: 'because', a: 'We stayed indoors', b: 'it rained.', label: 'Reason (Why?)' },
    { w: 'so', a: 'It started raining,', b: 'we stayed indoors.', label: 'Result (What next?)' },
  ];
  const [idx, setIdx] = useState(0);
  const b = bridges[idx];
  return (
    <div>
      <p className="small-label">Tap any of the 5 joining words to build the bridge:</p>
      <div className="lab-pill-row">
        {bridges.map((it, i) => (
          <button key={it.w} type="button" className={`lab-chip ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
            {it.w}
          </button>
        ))}
      </div>
      <div className="bridge-row">
        <div className="bridge-clause">{b.a}</div>
        <div className="bridge-pill">{b.w}</div>
        <div className="bridge-clause">{b.b}</div>
      </div>
      <div className="small-label" style={{ color: 'var(--teal)' }}><strong>{b.label}</strong></div>
    </div>
  );
}

/* 9. TENSES LAB: Simple Present / Past / Future Time Machine */
function TensesLab() {
  const states = [
    { label: 'Present', clue: 'Every day', form: 'Subject + verb (+s)', sentence: 'Every day, Maya reads a storybook.' },
    { label: 'Past', clue: 'Yesterday', form: 'Subject + V-ed / past', sentence: 'Yesterday, Maya read a storybook.' },
    { label: 'Future', clue: 'Tomorrow', form: 'Subject + will + base verb', sentence: 'Tomorrow, Maya will read a storybook.' },
  ];
  const [idx, setIdx] = useState(0);
  const c = states[idx];
  return (
    <div>
      <p className="small-label">Switch time to watch the verb pattern update live:</p>
      <div className="lab-pill-row">
        {states.map((s, i) => (
          <button key={s.label} type="button" className={`lab-chip ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="lab-sentence">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          <span className="eyebrow is-teal" style={{ margin: 0 }}>Clue: {c.clue}</span>
          <span className="eyebrow is-purple" style={{ margin: 0 }}>{c.form}</span>
        </div>
        <div>{c.sentence}</div>
      </div>
    </div>
  );
}

/* 10. SENTENCES LAB: Word Order Unjumbler */
function SentencesLab() {
  const target = ['The', 'puppy', 'chased', 'the', 'ball.'];
  const jumbled = ['ball.', 'chased', 'The', 'the', 'puppy'];
  const [built, setBuilt] = useState([]);
  const isDone = built.join(' ') === target.join(' ');

  const tapWord = (w, i) => {
    if (built.includes(`${i}:${w}`)) return;
    setBuilt((prev) => [...prev, `${i}:${w}`]);
  };
  const displayBuilt = built.map((tok) => tok.split(':')[1]).join(' ');

  return (
    <div>
      <p className="small-label">Tap the jumbled words in the right order to form a complete sentence:</p>
      <div className="lab-pill-row">
        {jumbled.map((w, i) => {
          const used = built.includes(`${i}:${w}`);
          return (
            <button key={`${i}-${w}`} type="button" disabled={used} className={`lab-chip ${used ? '' : 'is-active'}`} style={{ opacity: used ? 0.35 : 1 }} onClick={() => tapWord(w, i)}>
              {w}
            </button>
          );
        })}
      </div>
      <div className="lab-sentence" style={{ borderColor: isDone ? 'var(--color-success)' : undefined }}>
        {displayBuilt || 'Your sentence will appear here…'}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setBuilt([])}>Reset</button>
        {built.length === target.length ? (
          <span className="small-label" style={{ color: isDone ? 'var(--color-success)' : 'var(--color-retry)' }}>
            {isDone ? '✓ Perfect complete sentence!' : 'Not quite right — tap Reset and start with “The puppy…”.'}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/* 11. SUBJECT & PREDICATE LAB: Two-Coach Sentence Splitter */
function SubjectPredicateLab() {
  const rows = [
    { s: 'The friendly puppy', p: 'wagged its tail.' },
    { s: 'Our teacher', p: 'told a funny story.' },
    { s: 'Two red apples', p: 'sat on the plate.' },
    { s: 'Noah', p: 'rides his blue bicycle.' },
  ];
  const [idx, setIdx] = useState(0);
  const r = rows[idx];
  return (
    <div>
      <p className="small-label">Pick a sentence to split it into its Subject and Predicate coaches:</p>
      <div className="lab-pill-row">
        {rows.map((row, i) => (
          <button key={row.s} type="button" className={`lab-chip ${i === idx ? 'is-active' : ''}`} onClick={() => setIdx(i)}>
            Sentence {i + 1}
          </button>
        ))}
      </div>
      <div className="bridge-row">
        <div className="bridge-clause" style={{ borderColor: '#4F46E5', background: '#EEF2FF' }}>
          <div className="rule-tag-label">Subject (Who / What?)</div>
          <div style={{ fontSize: 18 }}>{r.s}</div>
        </div>
        <div className="bridge-pill">|</div>
        <div className="bridge-clause" style={{ borderColor: '#0F766E', background: '#F0FDFA' }}>
          <div className="rule-tag-label" style={{ color: '#0F766E' }}>Predicate (Includes Verb)</div>
          <div style={{ fontSize: 18 }}>{r.p}</div>
        </div>
      </div>
    </div>
  );
}

/* 12. PUNCTUATION LAB: Sentence Doctor */
function PunctuationLab() {
  const [fixed, setFixed] = useState(false);
  return (
    <div>
      <p className="small-label">Tap the button below to fix all 5 punctuation mistakes at once:</p>
      <div className="lab-sentence" style={{ borderColor: fixed ? 'var(--color-success)' : 'var(--color-retry)' }}>
        {fixed ? (
          <span><mark className="clue-pill">O</mark>n <mark className="clue-pill">M</mark>onday<mark className="clue-pill">,</mark> <mark className="clue-pill">I</mark> packed apples<mark className="clue-pill">,</mark> pears and milk<mark className="clue-pill">.</mark></span>
        ) : (
          'on monday i packed apples pears and milk'
        )}
      </div>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFixed((f) => !f)}>
        {fixed ? 'Show Messy Sentence' : 'Fix Punctuation ✓'}
      </button>
    </div>
  );
}

export function GrammarLab({ type }) {
  switch (type) {
    case 'noun': return <NounLab />;
    case 'pronoun': return <PronounLab />;
    case 'verb': return <VerbLab />;
    case 'adjective': return <AdjectiveLab />;
    case 'adverb': return <AdverbLab />;
    case 'articles': return <ArticlesLab />;
    case 'preposition': return <PrepositionLab />;
    case 'conjunction': return <ConjunctionLab />;
    case 'tenses': return <TensesLab />;
    case 'sentences': return <SentencesLab />;
    case 'subject-predicate': return <SubjectPredicateLab />;
    case 'punctuation': return <PunctuationLab />;
    default: return null;
  }
}
