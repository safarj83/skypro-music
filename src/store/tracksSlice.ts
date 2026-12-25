import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Track } from '@/types/track';

type TracksState = {
  currentTrack: Track | null;
  isPlay: boolean;
};

const initialState: TracksState = {
  currentTrack: null,
  isPlay: false,
};

const tracksSlice = createSlice({
  name: 'tracks',
  initialState,
  reducers: {
    setCurrentTrack(state, action: PayloadAction<Track>) {
      state.currentTrack = action.payload;
    },
    setIsPlaying(state, action: PayloadAction<boolean>) {
      state.isPlay = action.payload;
    },
  },
});

export const { setCurrentTrack, setIsPlaying } = tracksSlice.actions;
export type { TracksState };
export default tracksSlice.reducer;
