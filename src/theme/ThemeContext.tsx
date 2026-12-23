import React, { createContext, startTransition, useContext, useState } from 'react';

export type Theme = 'classic' | 'flightdeck';
const KEY = 'ida-theme'; // a display preference only; never used for tracking

const saved = (): Theme => {
  try {
    return localStorage.getItem(KEY) === 'flightdeck' ? 'flightdeck' : 'classic';
  } catch {
    return 'classic';
  }
};

const ThemeContext = createContext<{ theme: Theme; setTheme: (t: Theme) => void }>({ theme: 'classic', setTheme: () => {} });

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, set] = useState<Theme>(saved); // read before the first render, so no flash
  const setTheme = (next: Theme) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private browsing: the choice lasts for this visit */
    }
    startTransition(() => set(next)); // keeps the current page on screen while the theme loads
  };
  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
