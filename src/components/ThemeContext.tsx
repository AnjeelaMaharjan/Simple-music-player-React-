// contexts/ThemeContext.tsx

import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { ThemeContextType, ThemeProviderProps } from '../types';

const ThemeContext = createContext<ThemeContextType>({
  dark: false,
  toggle: () => {}
});

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [dark, setDark] = useState<boolean>(() => {
    // In a real app, you would use localStorage here
    const saved = localStorage.getItem('musicAppTheme');
    return saved ? JSON.parse(saved) : false;
  });
  
  const toggle = (): void => {
    setDark(prev => {
      const newTheme = !prev;
      localStorage.setItem('musicAppTheme', JSON.stringify(newTheme));
      return newTheme;
    });
  };
  
  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};