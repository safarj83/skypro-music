import Header from '@/components/Header/Header';
import PlayerSlot from '@/components/PlayerSlot/PlayerSlot';
import Sidebar from '@/components/Sidebar/Sidebar';
import TrackList from '@/components/TrackList/TrackList';

import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <main className={styles.main}>
          <Header />
          <TrackList />
          <Sidebar />
        </main>
        <PlayerSlot />
        <footer />
      </div>
    </div>
  );
}
