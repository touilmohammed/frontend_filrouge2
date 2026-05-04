import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export const useDarkMode = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useDarkMode doit être utilisé dans un ThemeProvider');
  }
  return context;
};
