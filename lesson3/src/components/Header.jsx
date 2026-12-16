import React from 'react';
import { useThemeStore } from '../store/useThemeStore';

function Header() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <header className="header">
      <h2>My Study</h2>
      <button onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Темная тема' : '☀️ Светлая тема'}
      </button>
    </header>
  );
}

export default Header;
