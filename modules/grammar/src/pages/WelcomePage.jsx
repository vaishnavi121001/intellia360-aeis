import { useEffect, useState } from 'react';
import { MODULE_META } from '../data/moduleMeta';
import { STAGE_AUDIO } from '../data/audioManifest';
import { SceneImage } from '../components/SceneImage';
import { PipOwl } from '../components/PipOwl';
import { Icon } from '../components/Icons';
import { playNarration, stopNarration, subscribeAudioState } from '../utils/sound';

export function WelcomePage({ soundEnabled, hasSavedProgress, onStart, onReset }) {
  const [audio, setAudio] = useState({ playing: false, url: null });
  useEffect(() => subscribeAudioState(setAudio), []);

  const pipUrl = STAGE_AUDIO.welcome.file;

  const toggle = (url) => {
    if (!soundEnabled) return;
    if (audio.playing && audio.url === url) stopNarration();
    else playNarration(url, soundEnabled);
  };

  return (
    <section className="welcome-shell" aria-label="Grammar Explorer Welcome">
      {/* Top purple banner header */}
      <div className="welcome-banner">
        <div className="banner-eyebrow">
          <Icon name="spark" size={14} />
          <span>{MODULE_META.heroEyebrow}</span>
        </div>
        <h1>{MODULE_META.title}</h1>
      </div>

      <div className="welcome-body">
        {/* Rainbow-framed hero illustration */}
        <div className="rainbow-frame">
          <SceneImage
            src="./assets/hero-grammar.jpg"
            alt="Students exploring English grammar together in a bright library"
          />
        </div>

        {/* Centered purple CTA button */}
        <button type="button" className="cta-purple" onClick={onStart}>
          <span>▶ {hasSavedProgress ? 'Continue Learning' : 'Start Learning'} →</span>
        </button>

        {/* Warm cream Pip the Owl banner */}
        <div className="pip-banner">
          <div className="pip-left">
            <PipOwl size={60} />
            <div>
              <p className="pip-quote">“{MODULE_META.tagline}”</p>
              <button
                type="button"
                className={`btn btn-sm ${audio.playing && audio.url === pipUrl ? 'btn-accent' : 'btn-outline'}`}
                disabled={!soundEnabled}
                onClick={() => toggle(pipUrl)}
              >
                <Icon name={audio.playing && audio.url === pipUrl ? 'stop' : 'sound-on'} size={16} />
                <span>{audio.playing && audio.url === pipUrl ? 'Stop Pip' : 'Listen to Pip'}</span>
              </button>
            </div>
          </div>

          <button type="button" className="btn btn-outline btn-sm" onClick={onReset}>
            <Icon name="retry" size={16} />
            <span>Reset Progress</span>
          </button>
        </div>
      </div>
    </section>
  );
}
