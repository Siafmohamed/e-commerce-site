import React, { createContext, useState, useCallback, useMemo, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      try {
        const theme = JSON.parse(savedTheme);
        setIsDark(theme);
      } catch (error) {
        console.error('Failed to load theme from localStorage:', error);
      }
    }
  }, []);

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(isDark));
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark(prevState => !prevState);
  }, []);

  // Memoize the value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      isDark,
      toggleTheme
    }),
    [isDark, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
