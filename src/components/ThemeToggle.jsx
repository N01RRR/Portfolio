import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    // Check saved local storage preference or default to dark
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    // Set the data-theme attribute on the <html> tag
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle light and dark mode"
      style={{
        fontFamily: 'var(--mono)',
        fontSize: '11px',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'var(--text)',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        padding: '8px 16px',
        cursor: 'crosshair',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'border-color 0.15s, color 0.15s',
      }}
    >
      {theme === 'dark' ? '☀️ LIGHT MODE' : '🌙 DARK MODE'}
    </button>
  );
}