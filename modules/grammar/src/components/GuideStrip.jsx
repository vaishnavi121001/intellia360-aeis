import { useEffect, useState } from 'react';
import { PipOwl } from './PipOwl';
import { Icon } from './Icons';
import { playNarration, stopNarration, subscribeAudioState } from '../utils/sound';

export function GuideStrip({ text, audioUrl, soundEnabled }) {
  const [audio, setAudio] = useState({ playing: false, url: null });
  useEffect(() => subscribeAudioState(setAudio), []);

  const playingThis = audio.playing && audioUrl && audio.url === audioUrl;

  const toggle = () => {
    if (!soundEnabled || !audioUrl) return;
    if (playingThis) stopNarration();
    else playNarration(audioUrl, soundEnabled);
  };

  return (
    <div className="guide-strip">
      <div style={{ flexShrink: 0 }}>
        <PipOwl size={48} />
      </div>
      <p style={{ flex: 1, minWidth: 0 }}>{text}</p>
      {audioUrl ? (
        <button type="button" className={`btn btn-sm ${playingThis ? 'btn-accent' : 'btn-outline'}`} disabled={!soundEnabled} onClick={toggle}>
          <Icon name={playingThis ? 'stop' : soundEnabled ? 'sound-on' : 'sound-off'} size={16} />
          <span className="hide-xs">{playingThis ? 'Stop' : 'Listen'}</span>
        </button>
      ) : null}
    </div>
  );
}
