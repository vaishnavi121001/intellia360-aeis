import { useEffect, useRef, useState } from 'react';
import SpeechBubble from '../visual/SpeechBubble';
import './GameComponents.css';

const PREFERRED_MIME_TYPES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/mp4',
  'audio/ogg;codecs=opus',
  'audio/ogg',
];

function getSupportedMimeType() {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  return PREFERRED_MIME_TYPES.find((t) => MediaRecorder.isTypeSupported(t)) || '';
}

export default function SpeakingSimGame({
  speaker = 'Ollie the Owl',
  prompt,
  example,
  starters = [],
  image = '/assets/images/maya.jpg',
  soundEnabled = true,
  onComplete,
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const audioRef = useRef(null);
  const urlRef = useRef(null);

  useEffect(() => {
    urlRef.current = audioUrl;
  }, [audioUrl]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      if (mediaRecorderRef.current?.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
      streamRef.current?.getTracks().forEach((t) => t.stop());
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const clearRecording = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
  };

  const startRecording = async () => {
    if (isRecording || mediaRecorderRef.current?.state === 'recording') return;
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('Recording is not supported here — you can still speak aloud!');
      return;
    }
    try {
      setError('');
      clearRecording();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mimeType = getSupportedMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data?.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || mimeType || 'audio/webm' });
        streamRef.current?.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        if (blob.size > 0) {
          setAudioUrl(URL.createObjectURL(blob));
          setDone(true);
          if (onComplete) onComplete();
        } else {
          setError('No sound detected. Please try recording again!');
        }
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setError('Microphone permission was not granted. You can still speak aloud!');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      audio.muted = false;
      audio.volume = 1;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setError('Could not play recording. Please try again.');
    }
  };

  return (
    <div className="game-card">
      <div className="game-card__media">
        <img src={image} alt={speaker} className="game-card__img game-card__img--char" />
      </div>

      <div className="game-card__body">
        <SpeechBubble
          speaker={speaker}
          text={prompt}
          tail="left"
          accent="primary"
          soundEnabled={soundEnabled}
        />

        {starters.length > 0 && (
          <div className="word-pool">
            {starters.map((s) => (
              <span key={s} className="starter-pill">
                {s}
              </span>
            ))}
          </div>
        )}

        {example && (
          <p className="sim-example">
            <strong>Example:</strong> &ldquo;{example}&rdquo;
          </p>
        )}

        <div className="game-card__actions">
          {!isRecording && (
            <button
              type="button"
              className="game-btn game-btn--primary"
              onClick={startRecording}
            >
              {audioUrl ? 'Record Again' : 'Record My Voice'}
            </button>
          )}
          {isRecording && (
            <button
              type="button"
              className="game-btn game-btn--danger"
              onClick={stopRecording}
            >
              Stop Recording
            </button>
          )}
          {audioUrl && !isRecording && (
            <button
              type="button"
              className="game-btn game-btn--secondary"
              onClick={togglePlay}
            >
              {isPlaying ? 'Pause' : 'Play My Voice'}
            </button>
          )}
          {!done && !isRecording && (
            <button
              type="button"
              className="game-btn game-btn--secondary"
              onClick={() => {
                setDone(true);
                if (onComplete) onComplete();
              }}
            >
              I Said It Aloud!
            </button>
          )}
        </div>

        {audioUrl && (
          <audio
            ref={audioRef}
            src={audioUrl}
            preload="metadata"
            onEnded={() => setIsPlaying(false)}
          />
        )}

        {isRecording && (
          <p className="game-feedback game-feedback--recording" role="status">
            I am listening! Speak clearly...
          </p>
        )}
        {done && !isRecording && (
          <p className="game-feedback game-feedback--correct" role="status">
            Great speaking! You earned credit for this mission!
          </p>
        )}
        {error && (
          <p className="game-feedback game-feedback--wrong" role="status">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
