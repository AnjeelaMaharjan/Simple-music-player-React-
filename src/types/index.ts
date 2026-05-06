// types/index.ts

export interface Song {
  id: number;
  title: string;
  file: string;
  duration?: number;
}

export interface ThemeContextType {
  dark: boolean;
  toggle: () => void;
}

export interface AudioPlayerProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onTimeUpdate: (time: number, duration: number) => void;
  currentTime: number;
  duration: number;
}

export interface SongListProps {
  songs: Song[];
  onPlay: (song: Song, isNewSong?: boolean) => void;
  onDelete: (songId: number) => void;
  currentSong: Song | null;
  isPlaying: boolean;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
}