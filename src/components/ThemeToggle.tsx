// components/ThemeToggle.tsx

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';

const ThemeToggle: React.FC = () => {
  const { dark, toggle } = useTheme();
  
  return (
    <button onClick={toggle} className="theme-toggle">
      {dark ? <Sun size={20} /> : <Moon size={20} />}
      {dark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
};

export default ThemeToggle;