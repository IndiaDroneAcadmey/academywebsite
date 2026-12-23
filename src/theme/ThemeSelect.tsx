import React from 'react';
import { useTheme, type Theme } from './ThemeContext';

const ThemeSelect: React.FC<{ className?: string }> = ({ className }) => {
  const { theme, setTheme } = useTheme();
  return (
    <select aria-label="Website theme" className={className} value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
      <option value="classic">Classic theme</option>
      <option value="flightdeck">Flight Deck theme</option>
    </select>
  );
};

export default ThemeSelect;
