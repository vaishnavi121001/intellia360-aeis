import { useEffect, useRef, useState } from 'react';
import './SpeakingPracticePanel.css';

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
  return PREFERRED_MIME_TYPES.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}

export default function SpeakingPracticePanel({
  instruction,
  exampleAnswer,
  sentenceStarters = [],
  customPromptPreview,
  illustration,
  onComplete,
}) {
  const [isSpeakingTurn, setIsSpeakingTurn] = useState(false);
  const [hasPractised, setHasPractised] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [recordingError, setRecordingError] = useState('');

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const audioRef = useRef(null);
  const audioUrlRef = useRef(null);

  useEffect(() => {
    audioUrlRef.current = audioUrl;
  }, [audioUrl]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
      }
    };
  }, []);

  const clearRecording = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
  };

  const handleStartSpeaking = () => {
    setIsSpeakingTurn(true);
    setHasPractised(false);
    setRecordingError('');
  };

  const handleFinishSpeaking = () => {
    if (isRecording && mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
    setIsSpeakingTurn(false);
    setHasPractised(true);
    if (onComplete) onComplete();
  };

  const handlePractiseAgain = () => {
    clearRecording();
    setIsSpeakingTurn(true);
    setHasPractised(false);
    setRecordingError('');
  };

  const startRecording = async () => {
    if (isRecording || mediaRecorderRef.current?.state === 'recording') {
      return;
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setRecordingError(
        'Voice recording is not supported in this browser, and that is okay! You can still practise speaking aloud.'
      );
      return;
    }

    try {
      setRecordingError('');
      clearRecording();

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = getSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const finalMimeType = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: finalMimeType });

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }

        if (blob.size === 0) {
          setRecordingError('No sound was recorded. Please tap Record My Voice and try again!');
          return;
        }

        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setRecordingError(
        'Microphone access was not granted. No worries — you can still practise speaking aloud!'
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handlePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setRecordingError('');
      audio.muted = false;
      audio.volume = 1;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setRecordingError('Could not play your recording. Please try recording again.');
    }
  };

  return (
    <section className="speaking-panel" aria-labelledby="speaking-panel-title">
      <div className="speaking-panel__header">
        <span className="speaking-panel__badge">Speaking Practice</span>
        <h2 id="speaking-panel-title" className="speaking-panel__title">
          My Turn to Speak!
        </h2>
      </div>

      <div className="speaking-panel__body">
        {illustration && <div className="speaking-panel__illustration">{illustration}</div>}

        <div className="speaking-panel__details">
          <p className="speaking-panel__instruction">{instruction}</p>

          {customPromptPreview && (
            <div className="speaking-panel__custom-preview">
              <span className="speaking-panel__label">Your Speaking Card:</span>
              <p>{customPromptPreview}</p>
            </div>
          )}

          <div className="speaking-panel__starters">
            <span className="speaking-panel__label">Helpful Sentence Starters:</span>
            <div className="speaking-panel__starter-chips">
              {sentenceStarters.map((starter) => (
                <span key={starter} className="speaking-panel__chip">
                  {starter}
                </span>
              ))}
            </div>
          </div>

          <div className="speaking-panel__example">
            <span className="speaking-panel__label">Example Answer:</span>
            <p className="speaking-panel__example-text">&ldquo;{exampleAnswer}&rdquo;</p>
          </div>

          <div className="speaking-panel__actions">
            {!isSpeakingTurn && !hasPractised && (
              <button
                type="button"
                className="speaking-panel__btn speaking-panel__btn--primary"
                onClick={handleStartSpeaking}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                  <path
                    d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"
                    fill="currentColor"
                  />
                  <path
                    d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span>My Turn to Speak</span>
              </button>
            )}

            {isSpeakingTurn && (
              <div className="speaking-panel__active-controls">
                {isRecording ? (
                  <div className="speaking-panel__recording-banner" role="status">
                    <span className="speaking-panel__rec-dot" aria-hidden="true" />
                    <span>I am listening!</span>
                  </div>
                ) : (
                  <div className="speaking-panel__speaking-banner">
                    <span className="speaking-panel__pulse" aria-hidden="true" />
                    <span>Speak aloud now! Take your time.</span>
                  </div>
                )}

                <div className="speaking-panel__btn-row">
                  {!isRecording && !audioUrl && (
                    <button
                      type="button"
                      className="speaking-panel__btn speaking-panel__btn--secondary"
                      onClick={startRecording}
                    >
                      Record My Voice
                    </button>
                  )}

                  {isRecording && (
                    <button
                      type="button"
                      className="speaking-panel__btn speaking-panel__btn--recording"
                      onClick={stopRecording}
                    >
                      Stop Recording
                    </button>
                  )}

                  {!isRecording && (
                    <button
                      type="button"
                      className="speaking-panel__btn speaking-panel__btn--primary"
                      onClick={handleFinishSpeaking}
                    >
                      I Finished Speaking!
                    </button>
                  )}
                </div>
              </div>
            )}

            {hasPractised && (
              <div className="speaking-panel__done-box">
                <p className="speaking-panel__done-text">
                  Great job speaking! Ollie the Owl is proud of you!
                </p>
                <button
                  type="button"
                  className="speaking-panel__btn speaking-panel__btn--secondary"
                  onClick={handlePractiseAgain}
                >
                  Practise Again
                </button>
              </div>
            )}

            {recordingError && (
              <p className="speaking-panel__note" role="status">
                {recordingError}
              </p>
            )}

            {audioUrl && !isRecording && (
              <div className="speaking-panel__playback">
                <p className="speaking-panel__playback-msg">
                  Great job! Listen to your voice.
                </p>
                <audio
                  ref={audioRef}
                  src={audioUrl}
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => {
                    setIsPlaying(false);
                    setRecordingError('Could not load your recording. Please try again.');
                  }}
                />
                <div className="speaking-panel__btn-row">
                  <button
                    type="button"
                    className="speaking-panel__btn speaking-panel__btn--primary"
                    onClick={handlePlayPause}
                  >
                    {isPlaying ? 'Pause' : 'Play My Recording'}
                  </button>
                  <button
                    type="button"
                    className="speaking-panel__btn speaking-panel__btn--secondary"
                    onClick={startRecording}
                  >
                    Record Again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
