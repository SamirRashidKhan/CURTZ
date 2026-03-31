import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('cutz-theme');
    const initialTheme = savedTheme === 'dark' ? 'dark' : 'light';
    setTheme(initialTheme);
    setIsLoaded(true);
    console.log('[ThemeContext] Loaded theme:', initialTheme);
  }, []);

  // Apply theme to HTML element
  useEffect(() => {
    if (!isLoaded) return;

    const html = document.documentElement;
    console.log('[ThemeContext] Setting theme:', theme);

    if (theme === 'dark') {
      html.classList.add('dark');
      console.log('[ThemeContext] Added "dark" class to <html>');
    } else {
      html.classList.remove('dark');
      console.log('[ThemeContext] Removed "dark" class from <html>');
    }

    // Verify
    console.log('[ThemeContext] HTML has dark class:', html.classList.contains('dark'));

    localStorage.setItem('cutz-theme', theme);
  }, [theme, isLoaded]);

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      console.log('[ThemeContext] Toggle: ', prev, '->', newTheme);
      return newTheme;
    });
  };

  if (!isLoaded) {
    return null; // Prevent flash of wrong theme
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
