'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import cn from 'classnames';
import Link from 'next/link';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setIsPlaying } from '@/store/tracksSlice';

import styles from './Player.module.css';

const formatTime = (seconds: number) => {
  const safeSeconds = Number.isFinite(seconds)
    ? Math.max(0, Math.floor(seconds))
    : 0;
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;

  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
};

const playAudio = (audio: HTMLAudioElement) => {
  void audio.play().catch((error: unknown) => {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return;
    }

    // Браузер может отклонить play() без пользовательского жеста.
    // Промис обработан, чтобы не было необработанного rejected Promise.
  });
};

export default function Player() {
  const dispatch = useAppDispatch();
  const currentTrack = useAppSelector((state) => state.tracks.currentTrack);
  const isPlay = useAppSelector((state) => state.tracks.isPlay);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isLoop, setIsLoop] = useState(false);

  const trackId = currentTrack?._id;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || trackId === undefined) {
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    setCurrentTime(0);
    setDuration(0);
    audio.load();
  }, [trackId]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || trackId === undefined) {
      return;
    }

    if (isPlay) {
      if (audio.paused) {
        playAudio(audio);
      }
      return;
    }

    audio.pause();
  }, [isPlay, trackId]);

  if (!currentTrack) {
    return null;
  }

  const handlePlayPause = () => {
    dispatch(setIsPlaying(!isPlay));
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (audio) {
      setCurrentTime(audio.currentTime);
    }
  };

  const handleDurationChange = () => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) {
      setDuration(audio.duration);
    }
  };

  const handleEnded = () => {
    const audio = audioRef.current;
    if (audio?.loop) {
      return;
    }

    dispatch(setIsPlaying(false));
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const nextTime = Number(event.target.value);
    if (!Number.isFinite(nextTime)) {
      return;
    }

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const nextVolume = Number(event.target.value);
    if (!Number.isFinite(nextVolume)) {
      return;
    }

    const clampedVolume = Math.min(1, Math.max(0, nextVolume));
    audio.volume = clampedVolume;
    setVolume(clampedVolume);
  };

  const handleLoopToggle = () => {
    setIsLoop((prev) => !prev);
  };

  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
  const safeCurrentTime = Number.isFinite(currentTime)
    ? Math.min(Math.max(0, currentTime), safeDuration)
    : 0;
  const progress =
    safeDuration > 0 ? (safeCurrentTime / safeDuration) * 100 : 0;
  const progressBackground = `linear-gradient(to right, #ad61ff 0%, #ad61ff ${progress}%, #2e2e2e ${progress}%, #2e2e2e 100%)`;

  return (
    <div className={styles.bar}>
      <audio
        ref={audioRef}
        src={currentTrack.track_file}
        className={styles.audio}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleDurationChange}
        onDurationChange={handleDurationChange}
        onEnded={handleEnded}
        loop={isLoop}
      />
      <div className={styles.bar__content}>
        <input
          className={styles.bar__playerProgress}
          type="range"
          min={0}
          max={safeDuration}
          step="any"
          value={safeCurrentTime}
          onChange={handleSeek}
          disabled={safeDuration === 0}
          aria-label="Перемотка трека"
          style={{ background: progressBackground }}
        />
        <div className={styles.bar__playerBlock}>
          <div className={styles.bar__player}>
            <div className={styles.player__controls}>
              <div className={styles.player__btnPrev}>
                <svg className={styles.player__btnPrevSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-prev" />
                </svg>
              </div>
              <button
                type="button"
                className={cn(styles.player__btnPlay, styles.btn)}
                onClick={handlePlayPause}
                aria-label={isPlay ? 'Пауза' : 'Воспроизвести'}
              >
                <svg className={styles.player__btnPlaySvg}>
                  <use
                    xlinkHref={
                      isPlay
                        ? '/img/icon/sprite.svg#icon-pause'
                        : '/img/icon/sprite.svg#icon-play'
                    }
                  />
                </svg>
              </button>
              <div className={styles.player__btnNext}>
                <svg className={styles.player__btnNextSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-next" />
                </svg>
              </div>
              <button
                type="button"
                className={cn(styles.player__btnRepeat, styles.btnIcon, {
                  [styles.player__btnRepeat_active]: isLoop,
                })}
                onClick={handleLoopToggle}
                aria-label={isLoop ? 'Выключить повтор' : 'Включить повтор'}
                aria-pressed={isLoop}
              >
                <svg className={styles.player__btnRepeatSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-repeat" />
                </svg>
              </button>
              <div className={cn(styles.player__btnShuffle, styles.btnIcon)}>
                <svg className={styles.player__btnShuffleSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-shuffle" />
                </svg>
              </div>
            </div>

            <div className={styles.player__trackPlay}>
              <div className={styles.trackPlay__contain}>
                <div className={styles.trackPlay__image}>
                  <svg className={styles.trackPlay__svg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-note" />
                  </svg>
                </div>
                <div className={styles.trackPlay__name}>
                  <Link className={styles.trackPlay__nameLink} href="#">
                    {currentTrack.name}
                  </Link>
                </div>
                <div className={styles.trackPlay__author}>
                  <Link className={styles.trackPlay__authorLink} href="#">
                    {currentTrack.author}
                  </Link>
                </div>
              </div>

              <div className={styles.trackPlay__dislike}>
                <div className={cn(styles.player__btnShuffle, styles.btnIcon)}>
                  <svg className={styles.trackPlay__likeSvg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-like" />
                  </svg>
                </div>
                <div className={cn(styles.trackPlay__dislike, styles.btnIcon)}>
                  <svg className={styles.trackPlay__dislikeSvg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-dislike" />
                  </svg>
                </div>
              </div>
            </div>

            <span className={styles.player__time}>
              <span className={styles.player__timeCurrent}>
                {formatTime(safeCurrentTime)}
              </span>
              <span>/</span>
              <span>{formatTime(safeDuration)}</span>
            </span>
          </div>
          <div className={styles.bar__volumeBlock}>
            <span className={styles.player__rate}>1x</span>
            <div className={styles.volume__content}>
              <div className={styles.volume__image}>
                <svg className={styles.volume__svg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-volume" />
                </svg>
              </div>
              <div className={cn(styles.volume__progress, styles.btn)}>
                <input
                  className={cn(styles.volume__progressLine, styles.btn)}
                  type="range"
                  name="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={handleVolumeChange}
                  aria-label="Громкость"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
