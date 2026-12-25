'use client';

import Player from '@/components/Player/Player';
import { useAppSelector } from '@/store/hooks';

import styles from './PlayerSlot.module.css';

export default function PlayerSlot() {
  const currentTrack = useAppSelector((state) => state.tracks.currentTrack);

  if (!currentTrack) {
    return null;
  }

  return (
    <>
      <div className={styles.spacer} aria-hidden="true" />
      <Player />
    </>
  );
}
