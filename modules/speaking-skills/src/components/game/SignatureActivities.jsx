import { useState } from 'react';
import PictureParkScene from '../visual/PictureParkScene';
import SpeechBubble from '../visual/SpeechBubble';
import { S05ItemIllustration } from '../visual/S05Illustrations';
import { S08SceneIllustration } from '../visual/S08ConversationScenes';
import { S09SpinningWheel, S09WorldScene } from '../visual/S09Visuals';
import { S03_DATA } from '../../data/lessons/s03';
import { S05_DATA } from '../../data/lessons/s05';
import { S07_DATA } from '../../data/lessons/s07';
import { S08_DATA } from '../../data/lessons/s08';
import { S09_DATA } from '../../data/lessons/s09';
import './GameComponents.css';

function speakOutLoud(text, soundEnabled) {
  if (!soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-GB';
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

/* 1. S-03: Explore the Park (tap hotspots + auto-speak) */
export function ParkExploreActivity({ soundEnabled, onComplete }) {
  const [selectedId, setSelectedId] = useState('dog');
  const [visited, setVisited] = useState(['dog']);
  const info = S03_DATA.parkHotspots[selectedId];

  const handleSelect = (id) => {
    setSelectedId(id);
    const next = S03_DATA.parkHotspots[id];
    if (next) {
      speakOutLoud(next.sentence, soundEnabled);
    }
    setVisited((prev) => {
      const updated = prev.includes(id) ? prev : [...prev, id];
      if (updated.length >= 3 && onComplete) onComplete();
      return updated;
    });
  };

  return (
    <div className="game-card game-card--stack" style={{ padding: '0.9rem', gap: '0.75rem', height: 'auto' }}>
      <div className="match-header">
        <h3 className="game-card__prompt">Explore the Park — Tap any picture to hear it!</h3>
        <span className="match-counter">{visited.length} explored</span>
      </div>
      <div style={{ width: '100%', maxWidth: '680px', margin: '0 auto' }}>
        <PictureParkScene selectedId={selectedId} onSelectHotspot={handleSelect} />
      </div>
      {info && (
        <SpeechBubble
          speaker={`Selected: ${info.name}`}
          text={info.sentence}
          tail="bottom"
          accent="teal"
          soundEnabled={soundEnabled}
        />
      )}
    </div>
  );
}

/* 2. S-05: My Like and Dislike Garden (illustrated sorting cards) */
export function LikeDislikeActivity({ soundEnabled, onComplete }) {
  const [choices, setChoices] = useState({});
  const [lastSentence, setLastSentence] = useState('');

  const handleSort = (item, choice) => {
    const next = { ...choices, [item.id]: choice };
    setChoices(next);
    const sentence = choice === 'like' ? item.likeSentence : item.dislikeSentence;
    setLastSentence(sentence);
    speakOutLoud(sentence, soundEnabled);
    if (Object.keys(next).length >= 3 && onComplete) onComplete();
  };

  return (
    <div className="game-card game-card--stack" style={{ padding: '0.9rem', gap: '0.65rem' }}>
      <div className="match-header">
        <h3 className="game-card__prompt">My Like and Dislike Garden</h3>
        <span className="match-counter">{Object.keys(choices).length} / {S05_DATA.gardenItems.length} sorted</span>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '0.6rem',
        }}
      >
        {S05_DATA.gardenItems.map((item) => {
          const picked = choices[item.id];
          return (
            <div
              key={item.id}
              style={{
                backgroundColor: 'var(--color-bg)',
                border: '2px solid var(--color-border)',
                borderRadius: '14px',
                padding: '0.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <S05ItemIllustration id={item.id} size={46} />
              <strong style={{ fontSize: '0.9rem' }}>{item.label}</strong>
              <div style={{ display: 'flex', gap: '0.3rem', width: '100%' }}>
                <button
                  type="button"
                  onClick={() => handleSort(item, 'like')}
                  style={{
                    flex: 1,
                    padding: '0.25rem 0.35rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    backgroundColor: picked === 'like' ? '#E6F4F1' : '#FFFFFF',
                    color: picked === 'like' ? '#0F766E' : '#1F2937',
                    border: picked === 'like' ? '2px solid #0F766E' : '1.5px solid #E5DFD3',
                  }}
                >
                  Like
                </button>
                <button
                  type="button"
                  onClick={() => handleSort(item, 'dislike')}
                  style={{
                    flex: 1,
                    padding: '0.25rem 0.35rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    backgroundColor: picked === 'dislike' ? '#FFF5D6' : '#FFFFFF',
                    color: picked === 'dislike' ? '#92400E' : '#1F2937',
                    border: picked === 'dislike' ? '2px solid #D97706' : '1.5px solid #E5DFD3',
                  }}
                >
                  Dislike
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {lastSentence && (
        <SpeechBubble
          speaker="Now You Say It!"
          text={lastSentence}
          tail="bottom"
          accent="teal"
          soundEnabled={soundEnabled}
        />
      )}
    </div>
  );
}

/* 3. S-07: Spot the Differences (tap animals/objects + auto-speak same or different) */
const S07_SPOTS = [
  { id: 'tree', label: 'Tree', left: '4%', top: '8%', width: '24%', height: '56%' },
  { id: 'animal', label: 'Animal', left: '26%', top: '28%', width: '24%', height: '48%' },
  { id: 'flowers', label: 'Flowers', left: '4%', top: '72%', width: '30%', height: '24%' },
  { id: 'ball', label: 'Ball', left: '48%', top: '66%', width: '14%', height: '22%' },
  { id: 'pond', label: 'Pond', left: '66%', top: '66%', width: '30%', height: '28%' },
];

export function SpotDiffActivity({ soundEnabled, onComplete }) {
  const [selected, setSelected] = useState('animal');
  const [found, setFound] = useState([]);
  const info = S07_DATA.hotspotInfo[selected];

  const handleTap = (id) => {
    setSelected(id);
    const nextInfo = S07_DATA.hotspotInfo[id];
    if (nextInfo) speakOutLoud(nextInfo.sentence, soundEnabled);
    if (['animal', 'flowers', 'ball'].includes(id)) {
      setFound((prev) => {
        const updated = prev.includes(id) ? prev : [...prev, id];
        if (updated.length === 3 && onComplete) onComplete();
        return updated;
      });
    }
  };

  return (
    <div className="game-card game-card--stack" style={{ padding: '0.9rem', gap: '0.65rem' }}>
      <div className="match-header">
        <h3 className="game-card__prompt">Tap Picture A or B — Same or Different?</h3>
        <span className="match-counter">Differences: {found.length} / 3</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        {['/assets/images/s07/picture-a.jpg', '/assets/images/s07/picture-b.jpg'].map((src, i) => (
          <div
            key={src}
            style={{
              position: 'relative',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '2px solid var(--color-border)',
            }}
          >
            <img
              src={src}
              alt={i === 0 ? 'Picture A' : 'Picture B'}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
            {S07_SPOTS.map((spot) => (
              <button
                key={`${i}-${spot.id}`}
                type="button"
                onClick={() => handleTap(spot.id)}
                aria-label={`${i === 0 ? 'Picture A' : 'Picture B'}: ${spot.label}`}
                style={{
                  position: 'absolute',
                  left: spot.left,
                  top: spot.top,
                  width: spot.width,
                  height: spot.height,
                  borderRadius: '12px',
                  border: selected === spot.id ? '3px solid #FFC83D' : '2px dashed rgba(255,255,255,0.75)',
                  backgroundColor: selected === spot.id ? 'rgba(31,95,191,0.18)' : 'rgba(255,255,255,0.05)',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        ))}
      </div>
      {info && (
        <SpeechBubble
          speaker={info.name}
          text={info.sentence}
          tail="bottom"
          accent="teal"
          soundEnabled={soundEnabled}
        />
      )}
    </div>
  );
}

/* 4. S-08: Choose a Conversation! (all 4 scenes + spotlight + auto-speak caption) */
export function ConversationScenesActivity({ soundEnabled, onComplete }) {
  const [sceneId, setSceneId] = useState('scene1');
  const [lineIdx, setLineIdx] = useState(0);
  const scene = S08_DATA.conversationScenes.find((s) => s.id === sceneId) || S08_DATA.conversationScenes[0];
  const line = scene.lines[lineIdx] || scene.lines[0];

  const handleSceneChange = (id) => {
    setSceneId(id);
    setLineIdx(0);
    const nextScene = S08_DATA.conversationScenes.find((s) => s.id === id);
    if (nextScene?.lines[0]) {
      speakOutLoud(nextScene.lines[0].text, soundEnabled);
    }
  };

  const handleNextLine = () => {
    const next = (lineIdx + 1) % scene.lines.length;
    setLineIdx(next);
    speakOutLoud(scene.lines[next].text, soundEnabled);
    if (next === scene.lines.length - 1 && onComplete) onComplete();
  };

  return (
    <div className="game-card game-card--stack" style={{ padding: '0.9rem', gap: '0.6rem' }}>
      <div className="word-pool">
        {S08_DATA.conversationScenes.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`word-tile ${sceneId === s.id ? 'word-tile--placed' : ''}`}
            style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}
            onClick={() => handleSceneChange(s.id)}
          >
            {s.title}
          </button>
        ))}
      </div>
      <div style={{ maxWidth: '720px', width: '100%', margin: '0 auto' }}>
        <S08SceneIllustration sceneId={scene.id} activeSide={line.side} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <SpeechBubble
            speaker={line.speaker}
            text={line.text}
            tail="bottom"
            accent={line.side === 'left' ? 'primary' : 'teal'}
            soundEnabled={soundEnabled}
          />
        </div>
        <button type="button" className="game-btn game-btn--primary" onClick={handleNextLine}>
          Next Line →
        </button>
      </div>
    </div>
  );
}

/* 5. S-09: My Favourite Wheel (spin + choose + explain + auto-speak) */
const WHEEL_DETAILS = [
  { worldId: 'pets', items: ['Cats', 'Dogs', 'Rabbits', 'Birds'], reasons: ['they are cute', 'they are friendly', 'they are playful'] },
  { worldId: 'food', items: ['Mangoes', 'Apples', 'Strawberries', 'Ice cream'], reasons: ['they are sweet', 'they are tasty', 'they are delicious'] },
  { worldId: 'colour', items: ['Blue', 'Yellow', 'Teal', 'Pink'], reasons: ['it is bright', 'it is pretty', 'it is cheerful'] },
  { worldId: 'activities', items: ['Football', 'Painting', 'Reading', 'Cycling'], reasons: ['it is fun', 'it is exciting', 'it is interesting'] },
  { worldId: 'places', items: ['The beach', 'The park', 'The mountains', 'The garden'], reasons: ['it is beautiful', 'it is peaceful', 'it is exciting'] },
];

export function FavouriteWheelActivity({ soundEnabled, onComplete }) {
  const [wheelIdx, setWheelIdx] = useState(0);
  const [rotation, setRotation] = useState(-36);
  const [fav, setFav] = useState('');
  const [reason, setReason] = useState('');

  const detail = WHEEL_DETAILS[wheelIdx];
  const sentence = fav && reason ? `I like ${fav.toLowerCase()} because ${reason}.` : '';

  const spin = () => {
    const next = (wheelIdx + 1 + Math.floor(Math.random() * 4)) % S09_DATA.wheelCategories.length;
    const targetAngle = -(next * 72 + 36);
    const fullSpins = Math.ceil(rotation / 360) * 360 + 720;
    setWheelIdx(next);
    setRotation(fullSpins + targetAngle);
    setFav('');
    setReason('');
    speakOutLoud(S09_DATA.wheelCategories[next], soundEnabled);
  };

  return (
    <div className="game-card" style={{ padding: '0.9rem', gap: '1rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <S09SpinningWheel rotation={rotation} />
        <button type="button" className="game-btn game-btn--primary" onClick={spin}>
          Spin the Wheel!
        </button>
      </div>
      <div className="game-card__body" style={{ gap: '0.6rem' }}>
        <h3 className="game-card__prompt">Topic: {S09_DATA.wheelCategories[wheelIdx]}</h3>
        <div style={{ maxWidth: '420px' }}>
          <S09WorldScene worldId={detail.worldId} />
        </div>
        <div className="word-pool">
          {detail.items.map((it) => (
            <button
              key={it}
              type="button"
              className={`word-tile ${fav === it ? 'word-tile--placed' : ''}`}
              style={{ fontSize: '0.88rem', padding: '0.35rem 0.8rem' }}
              onClick={() => setFav(it)}
            >
              {it}
            </button>
          ))}
        </div>
        {fav && (
          <div className="word-pool">
            {detail.reasons.map((r) => (
              <button
                key={r}
                type="button"
                className={`word-tile ${reason === r ? 'is-correct' : ''}`}
                style={{ fontSize: '0.85rem', padding: '0.3rem 0.75rem' }}
                onClick={() => {
                  setReason(r);
                  speakOutLoud(`I like ${fav.toLowerCase()} because ${r}.`, soundEnabled);
                  if (onComplete) onComplete();
                }}
              >
                {r}
              </button>
            ))}
          </div>
        )}
        {sentence && (
          <SpeechBubble
            speaker="Now You Say It!"
            text={sentence}
            tail="bottom"
            accent="teal"
            soundEnabled={soundEnabled}
          />
        )}
      </div>
    </div>
  );
}
