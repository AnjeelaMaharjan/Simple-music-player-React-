// components/AudioPlayer.tsx

import React, { useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';
import { useTheme } from './ThemeContext';
import type { AudioPlayerProps } from '.././types/index';

const AudioPlayer: React.FC<AudioPlayerProps> = ({ 
  currentSong, 
  isPlaying, 
  onPlay, 
  onPause, 
  onNext, 
  onPrev, 
  onTimeUpdate, 
  currentTime, 
  duration 
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { dark } = useTheme();
  
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e: Error) => console.log('Playback failed:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);
  
  useEffect(() => {
    if (audioRef.current && currentSong) {
      audioRef.current.src = currentSong.file;
      audioRef.current.load();
    }
  }, [currentSong]);
  
  const handleTimeUpdate = (): void => {
    if (audioRef.current) {
      onTimeUpdate(audioRef.current.currentTime, audioRef.current.duration || 0);
    }
  };
  
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (audioRef.current && duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      const newTime = percent * duration;
      audioRef.current.currentTime = newTime;
    }
  };
  
  const formatTime = (time: number): string => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };
  
  const progressPercent = duration ? (currentTime / duration) * 100 : 0;
  
  return (
    <div className={`player-container ${dark ? 'dark' : 'light'}`}>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={onNext}
        onLoadedMetadata={handleTimeUpdate}
      />
      
      {currentSong && (
        <div className="now-playing">
          <div className="song-info">
            <Music className="music-icon" />
            <div>
              <h3>{currentSong.title}</h3>
              <p>Now Playing</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="progress-container">
        <span className="time">{formatTime(currentTime)}</span>
        <div className="progress-bar" onClick={handleSeek}>
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="time">{formatTime(duration)}</span>
      </div>
      
      <div className="controls">
        <button onClick={onPrev} className="control-btn" disabled={!currentSong}>
          <SkipBack size={20} />
        </button>
        <button 
          onClick={isPlaying ? onPause : onPlay} 
          className="play-btn"
          disabled={!currentSong}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button onClick={onNext} className="control-btn" disabled={!currentSong}>
          <SkipForward size={20} />
        </button>
      </div>
    </div>
  );
};

export default AudioPlayer;