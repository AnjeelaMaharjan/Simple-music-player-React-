// components/SongList.tsx

import React, { useState } from 'react';
import { Play, Pause, Trash2, Upload, Music } from 'lucide-react';
import { useTheme } from './ThemeContext';
import type { SongListProps, Song } from '../types';

const SongList: React.FC<SongListProps> = ({
  songs,
  onPlay,
  onDelete,
  currentSong,
  isPlaying
}) => {
  const { dark } = useTheme();
  const [newSongTitle, setNewSongTitle] = useState<string>('');
  const [newSongFile, setNewSongFile] = useState<File | null>(null);

  const addSong = (): void => {
    if (newSongTitle.trim() && newSongFile) {
      const fileURL = URL.createObjectURL(newSongFile);
      const newSong: Song = {
        id: Date.now(),
        title: newSongTitle.trim(),
        file: fileURL
      };

      // Add song to the list (parent component will handle state)
      onPlay(newSong, true); // true indicates this is a new song to add
      setNewSongTitle('');
      setNewSongFile(null);

      // Reset file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0] || null;
    setNewSongFile(file);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setNewSongTitle(e.target.value);
  };

  return (
    <div className={`playlist-container ${dark ? 'dark' : 'light'}`}>
      <h2 className="playlist-title">
        <Music className="title-icon" />
        My Playlist ({songs.length} songs)
      </h2>

      <div className="add-song-form">
        <div className="input-group">
          <input
            type="text"
            value={newSongTitle}
            onChange={handleTitleChange}
            placeholder="Enter song title..."
            className="song-title-input"
          />
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            className="file-input"
          />
        </div>
        <button
          onClick={addSong}
          className="add-btn"
          disabled={!newSongTitle.trim() || !newSongFile}
        >
          <Upload size={16} />
          Add Song
        </button>
      </div>

      <div className="songs-list">
        {songs.length === 0 ? (
          <div className="empty-state">
            <Music size={48} className="empty-icon" />
            <p>No songs in your playlist</p>
            <p>Add some music to get started!</p>
          </div>
        ) : (
          songs.map((song: Song, index: number) => (
            <div
              key={song.id}
              className={`song-item ${currentSong?.id === song.id ? 'active' : ''}`}
            >
              <div className="song-info">
                <div className="song-number">{index + 1}</div>
                <div className="song-details">
                  <span className="song-title">{song.title}</span>
                  {currentSong?.id === song.id && (
                    <div className="playing-indicator">
                      {isPlaying ? '♪ Playing' : '⏸ Paused'}
                    </div>
                  )}
                </div>
              </div>
              <div className="song-actions">
                <button
                  onClick={() => onPlay(song)}
                  className="action-btn play-btn-small"
                >
                  {currentSong?.id === song.id && isPlaying ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button
                  onClick={() => onDelete(song.id)}
                  className="action-btn delete-btn"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SongList;