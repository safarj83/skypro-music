'use client';

import { useState, type KeyboardEvent, type MouseEvent } from 'react';
import cn from 'classnames';
import Link from 'next/link';

import { data } from '@/data';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCurrentTrack, setIsPlaying } from '@/store/tracksSlice';
import type { Track } from '@/types/track';
import styles from './TrackList.module.css';

type FilterName = 'author' | 'year' | 'genre';
type SortValue = 'default' | 'newest' | 'oldest';

const authors = Array.from(new Set(data.map((track) => track.author))).filter(
  (author) => author.trim() !== '',
);

const genres = Array.from(new Set(data.flatMap((track) => track.genre))).filter(
  (genre) => genre.trim() !== '',
);

const sortOptions: { value: SortValue; label: string }[] = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'newest', label: 'Сначала новые' },
  { value: 'oldest', label: 'Сначала старые' },
];

const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;

  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
};

const toggleValue = (values: string[], value: string) =>
  values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];

export default function TrackList() {
  const [openFilter, setOpenFilter] = useState<FilterName | null>(null);
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedSort, setSelectedSort] = useState<SortValue>('default');

  const dispatch = useAppDispatch();
  const currentTrack = useAppSelector((state) => state.tracks.currentTrack);
  const isPlay = useAppSelector((state) => state.tracks.isPlay);

  const toggleFilter = (filter: FilterName) => {
    setOpenFilter((current) => (current === filter ? null : filter));
  };

  const handleTrackSelect = (track: Track) => {
    dispatch(setCurrentTrack(track));
    dispatch(setIsPlaying(true));
  };

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    track: Track,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    handleTrackSelect(track);
  };

  const handleTrackKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
    track: Track,
  ) => {
    if (event.target !== event.currentTarget) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleTrackSelect(track);
    }
  };

  return (
    <div className={styles.centerblock}>
      <div className={styles.centerblock__search}>
        <svg className={styles.search__svg}>
          <use xlinkHref="/img/icon/sprite.svg#icon-search" />
        </svg>
        <input
          className={styles.search__text}
          type="search"
          placeholder="Поиск"
          name="search"
        />
      </div>
      <h2 className={styles.centerblock__h2}>Треки</h2>
      <div className={styles.centerblock__filter}>
        <div className={styles.filter__title}>Искать по:</div>
        <div className={styles.filter__wrapper}>
          <button
            type="button"
            className={cn(styles.filter__button, {
              [styles.active]: openFilter === 'author',
            })}
            onClick={() => toggleFilter('author')}
          >
            исполнителю
          </button>
          {openFilter === 'author' && (
            <div className={styles.filter__list}>
              {authors.map((author) => (
                <button
                  key={author}
                  type="button"
                  className={cn(styles.filter__item, {
                    [styles.filter__item_active]:
                      selectedAuthors.includes(author),
                  })}
                  onClick={() =>
                    setSelectedAuthors((current) =>
                      toggleValue(current, author),
                    )
                  }
                >
                  {author}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={styles.filter__wrapper}>
          <button
            type="button"
            className={cn(styles.filter__button, {
              [styles.active]: openFilter === 'year',
            })}
            onClick={() => toggleFilter('year')}
          >
            году выпуска
          </button>
          {openFilter === 'year' && (
            <div className={styles.filter__list}>
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={cn(styles.filter__item, {
                    [styles.filter__item_active]: selectedSort === option.value,
                  })}
                  onClick={() => setSelectedSort(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={styles.filter__wrapper}>
          <button
            type="button"
            className={cn(styles.filter__button, {
              [styles.active]: openFilter === 'genre',
            })}
            onClick={() => toggleFilter('genre')}
          >
            жанру
          </button>
          {openFilter === 'genre' && (
            <div className={styles.filter__list}>
              {genres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className={cn(styles.filter__item, {
                    [styles.filter__item_active]:
                      selectedGenres.includes(genre),
                  })}
                  onClick={() =>
                    setSelectedGenres((current) => toggleValue(current, genre))
                  }
                >
                  {genre}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className={styles.centerblock__content}>
        <div className={styles.content__title}>
          <div className={cn(styles.playlistTitle__col, styles.col01)}>
            Трек
          </div>
          <div className={cn(styles.playlistTitle__col, styles.col02)}>
            Исполнитель
          </div>
          <div className={cn(styles.playlistTitle__col, styles.col03)}>
            Альбом
          </div>
          <div className={cn(styles.playlistTitle__col, styles.col04)}>
            <svg className={styles.playlistTitle__svg}>
              <use xlinkHref="/img/icon/sprite.svg#icon-watch" />
            </svg>
          </div>
        </div>
        <div className={styles.content__playlist}>
          {data.map((track) => {
            const isCurrent = currentTrack?._id === track._id;

            return (
              <div
                className={styles.playlist__item}
                key={track._id}
                role="button"
                tabIndex={0}
                aria-label={`Воспроизвести трек ${track.name} — ${track.author}`}
                onClick={() => handleTrackSelect(track)}
                onKeyDown={(event) => handleTrackKeyDown(event, track)}
              >
                <div className={styles.playlist__track}>
                  <div className={styles.track__title}>
                    <div className={styles.track__titleImage}>
                      {isCurrent ? (
                        <span
                          className={cn(styles.track__dot, {
                            [styles.track__dot_pulsing]: isPlay,
                          })}
                          aria-hidden="true"
                        />
                      ) : (
                        <svg className={styles.track__titleSvg}>
                          <use xlinkHref="/img/icon/sprite.svg#icon-note" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <Link
                        className={styles.track__titleLink}
                        href="#"
                        onClick={(event) => handleLinkClick(event, track)}
                      >
                        {track.name}
                      </Link>
                    </div>
                  </div>
                  <div className={styles.track__author}>
                    <Link
                      className={styles.track__authorLink}
                      href="#"
                      onClick={(event) => handleLinkClick(event, track)}
                    >
                      {track.author}
                    </Link>
                  </div>
                  <div className={styles.track__album}>
                    <Link
                      className={styles.track__albumLink}
                      href="#"
                      onClick={(event) => handleLinkClick(event, track)}
                    >
                      {track.album}
                    </Link>
                  </div>
                  <div>
                    <svg className={styles.track__timeSvg}>
                      <use xlinkHref="/img/icon/sprite.svg#icon-like" />
                    </svg>
                    <span className={styles.track__timeText}>
                      {formatDuration(track.duration_in_seconds)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
