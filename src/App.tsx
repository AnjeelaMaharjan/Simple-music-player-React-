// App.tsx

import React, { useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { ThemeProvider, useTheme } from './components/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import AudioPlayer from './components/AudioPlayer';
import SongList from './components/SongList';
import type{ Song } from './types';
import './styles/globals.css';

const MusicApp: React.FC = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const { dark } = useTheme();
  
  // Load songs from localStorage on component mount
  useEffect(() => {
    try {
      const savedSongs = localStorage.getItem('musicPlaylist');
      if (savedSongs) {
        setSongs(JSON.parse(savedSongs));
      }
    } catch (error) {
      console.log('Failed to load songs from localStorage:', error);
    }
  }, []);
  
  // Save songs to localStorage whenever songs change
  useEffect(() => {
    try {
      localStorage.setItem('musicPlaylist', JSON.stringify(songs));
    } catch (error) {
      console.log('Failed to save songs to localStorage:', error);
    }
  }, [songs]);
  
  const currentSong: Song | null = currentSongIndex >= 0 ? songs[currentSongIndex] : null;
  
  const handlePlay = (song: Song, isNewSong: boolean = false): void => {
    if (isNewSong) {
      // Adding new song
      const newSongs = [...songs, song];
      setSongs(newSongs);
      setCurrentSongIndex(newSongs.length - 1);
      setIsPlaying(true);
    } else {
      // Playing existing song
      const index = songs.findIndex((s: Song) => s.id === song.id);
      if (index !== -1) {
        setCurrentSongIndex(index);
        setIsPlaying(true);
      }
    }
  };
  
  const handlePause = (): void => setIsPlaying(false);
  
  const handleNext = (): void => {
    if (songs.length > 0) {
      const nextIndex = (currentSongIndex + 1) % songs.length;
      setCurrentSongIndex(nextIndex);
      setIsPlaying(true);
    }
  };
  
  const handlePrev = (): void => {
    if (songs.length > 0) {
      const prevIndex = currentSongIndex > 0 ? currentSongIndex - 1 : songs.length - 1;
      setCurrentSongIndex(prevIndex);
      setIsPlaying(true);
    }
  };
  
  const handleDelete = (songId: number): void => {
    const newSongs = songs.filter((song: Song) => song.id !== songId);
    setSongs(newSongs);
    
    // Clean up object URL to prevent memory leaks
    const deletedSong = songs.find(song => song.id === songId);
    if (deletedSong && deletedSong.file.startsWith('blob:')) {
      URL.revokeObjectURL(deletedSong.file);
    }
    
    // Adjust current song index if necessary
    if (currentSong && currentSong.id === songId) {
      setIsPlaying(false);
      setCurrentSongIndex(-1);
    } else if (currentSongIndex >= newSongs.length) {
      setCurrentSongIndex(newSongs.length - 1);
    } else {
      // Update index if a song before current was deleted
      const currentSongInNewList = newSongs.findIndex(song => song.id === currentSong?.id);
      setCurrentSongIndex(currentSongInNewList);
    }
  };
  
  const handleTimeUpdate = (time: number, dur: number): void => {
    setCurrentTime(time);
    setDuration(dur);
  };
  
  return (
    <div className={`app ${dark ? 'dark-theme' : 'light-theme'}`}>
      <header className="app-header">
        <h1 className="app-title">
          <Volume2 className="app-icon" />
          Simple Music Player
        </h1>
        <ThemeToggle />
      </header>
      
      <main className="app-main">
        <SongList 
          songs={songs}
          onPlay={handlePlay}
          onDelete={handleDelete}
          currentSong={currentSong}
          isPlaying={isPlaying}
        />
        
        <AudioPlayer 
          currentSong={currentSong}
          isPlaying={isPlaying}
          onPlay={() => setIsPlaying(true)}
          onPause={handlePause}
          onNext={handleNext}
          onPrev={handlePrev}
          onTimeUpdate={handleTimeUpdate}
          currentTime={currentTime}
          duration={duration}
        />
      </main>
    </div>
  );
};

// Main App with Theme Provider
const App: React.FC = () => (
  <>
  <ThemeProvider>
    <MusicApp />
  </ThemeProvider>
  </>
);

export default App;