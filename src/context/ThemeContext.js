import React, { createContext, useState, useEffect } from 'react';
import { THEME_OPTIONS } from '../utils/constants';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Charger la préférence de thème au montage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      const isDark = savedTheme === THEME_OPTIONS.DARK;
      setIsDarkMode(isDark);
      applyTheme(isDark);
    } else {
      // Vérifier la préférence système
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;
      setIsDarkMode(prefersDark);
      applyTheme(prefersDark);
    }
  }, []);

  const applyTheme = (isDark) => {
    const html = document.documentElement;
    if (isDark) {
      html.removeAttribute('data-theme');
    } else {
      html.setAttribute('data-theme', THEME_OPTIONS.LIGHT);
    }
  };

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem(
      'theme',
      newMode ? THEME_OPTIONS.DARK : THEME_OPTIONS.LIGHT
    );
    applyTheme(newMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
