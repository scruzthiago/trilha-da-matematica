import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import { BlurSwap } from './MotionPrimitives';

const SPEEDS = [1, 1.25, 1.5, 1.75, 2];

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function readStorage(key, fallback) {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

/**
 * AudioOverviewPlayer: calm, editorial inline audio player for external
 * NotebookLM audio overviews. Persists playback speed and per-lesson position.
 */
export default function AudioOverviewPlayer({ lessonId, audio }) {
  const audioRef = useRef(null);
  const lastSavedRef = useRef(0);
  const restoredRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [speed, setSpeed] = useState(() => {
    const saved = Number(readStorage('audio_playback_rate', '1'));
    return SPEEDS.includes(saved) ? saved : 1;
  });

  const posKey = `audio_pos_${audio?.storageKey || lessonId}`;

  // Reset player state when switching lessons or URLs
  useEffect(() => {
    setIsPlaying(false);
    setHasError(false);
    setCurrentTime(0);
    setDuration(0);
    restoredRef.current = false;
    lastSavedRef.current = 0;
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, [lessonId, audio?.url]);

  // Apply playback rate whenever speed changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
    writeStorage('audio_playback_rate', speed);
  }, [speed]);

  if (!audio?.url) return null;

  const handleLoadedMetadata = () => {
    const el = audioRef.current;
    if (!el) return;
    setDuration(el.duration || 0);
    el.playbackRate = speed;
    setHasError(false);

    if (!restoredRef.current) {
      restoredRef.current = true;
      const savedPos = Number(readStorage(posKey, '0'));
      if (Number.isFinite(savedPos) && savedPos > 3 && savedPos < (el.duration || 0) - 5) {
        el.currentTime = savedPos;
        setCurrentTime(savedPos);
      }
    }
  };

  const handleTimeUpdate = () => {
    const el = audioRef.current;
    if (!el) return;
    const now = el.currentTime || 0;
    setCurrentTime(now);
    if (Math.abs(now - lastSavedRef.current) >= 4) {
      lastSavedRef.current = now;
      writeStorage(posKey, Math.floor(now));
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    writeStorage(posKey, 0);
  };

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        setHasError(false);
        await el.play();
        setIsPlaying(true);
      } catch {
        setHasError(true);
        setIsPlaying(false);
      }
    } else {
      el.pause();
      setIsPlaying(false);
      writeStorage(posKey, Math.floor(el.currentTime || 0));
    }
  };

  const skipBy = (delta) => {
    const el = audioRef.current;
    if (!el) return;
    const maxTime = el.duration || duration || 0;
    const next = Math.min(Math.max(0, (el.currentTime || 0) + delta), maxTime || Infinity);
    el.currentTime = next;
    setCurrentTime(next);
    writeStorage(posKey, Math.floor(next));
  };

  const handleSeek = (e) => {
    const el = audioRef.current;
    const next = Number(e.target.value);
    if (!el || !Number.isFinite(next)) return;
    el.currentTime = next;
    setCurrentTime(next);
    writeStorage(posKey, Math.floor(next));
  };

  const cycleSpeed = () => {
    const idx = SPEEDS.indexOf(speed);
    const next = SPEEDS[(idx + 1) % SPEEDS.length];
    setSpeed(next);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section className="audio-card" aria-label={audio.title}>
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          setIsPlaying(false);
          if (audioRef.current) {
            writeStorage(posKey, Math.floor(audioRef.current.currentTime || 0));
          }
        }}
        onEnded={handleEnded}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      >
        <source src={audio.url} type={audio.mimeType} />
      </audio>

      <div className="audio-card-top">
        <div className="audio-meta">
          <span className="audio-icon-badge" aria-hidden="true">
            <Headphones size={15} />
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="audio-title">{audio.title}</div>
            {audio.subtitle && <div className="audio-sub">{audio.subtitle}</div>}
          </div>
        </div>

        <div className="audio-actions">
          <button
            type="button"
            className="audio-chip-btn tabular"
            onClick={cycleSpeed}
            title="Alterar velocidade de reprodução"
            aria-label={`Velocidade ${speed}x`}
          >
            <BlurSwap swapKey={speed}>{speed}x</BlurSwap>
          </button>
          <a
            href={audio.rawUrl || audio.url}
            target="_blank"
            rel="noopener noreferrer"
            className="audio-link-btn"
            title="Abrir arquivo de áudio em nova aba"
            aria-label="Abrir áudio em nova aba"
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {hasError ? (
        <div className="audio-error-row" role="alert">
          <AlertCircle size={15} style={{ flexShrink: 0 }} />
          <span>
            Não foi possível reproduzir o link diretamente no player. Verifique se a URL é um link
            direto para o arquivo de áudio ou{' '}
            <a
              href={audio.rawUrl || audio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="audio-error-link"
            >
              abra em uma nova aba
            </a>
            .
          </span>
        </div>
      ) : (
        <div className="audio-controls-row">
          <div className="audio-transport">
            <button
              type="button"
              className="audio-play-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pausar áudio' : 'Reproduzir áudio'}
            >
              <BlurSwap swapKey={isPlaying ? 'pause' : 'play'}>
                {isPlaying ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: '1px' }} />}
              </BlurSwap>
            </button>

            <button
              type="button"
              className="audio-skip-btn"
              onClick={() => skipBy(-15)}
              title="Voltar 15 segundos"
              aria-label="Voltar 15 segundos"
            >
              <RotateCcw size={14} />
              <span>15</span>
            </button>

            <button
              type="button"
              className="audio-skip-btn"
              onClick={() => skipBy(15)}
              title="Avançar 15 segundos"
              aria-label="Avançar 15 segundos"
            >
              <RotateCw size={14} />
              <span>15</span>
            </button>
          </div>

          <div className="audio-scrubber-wrap">
            <span className="audio-time tabular">{formatTime(currentTime)}</span>
            <input
              type="range"
              className="audio-range"
              min={0}
              max={duration || 0}
              step={0.5}
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
              disabled={!duration}
              aria-label="Progresso do áudio"
              style={{ '--audio-progress': `${progressPct}%` }}
            />
            <span className="audio-time tabular">{duration > 0 ? formatTime(duration) : '--:--'}</span>
          </div>
        </div>
      )}
    </section>
  );
}
