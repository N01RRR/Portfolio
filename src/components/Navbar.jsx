import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const links = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Navbar() {
  const [clock, setClock] = useState('--:--:--');
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString('en-GB', { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <span className={styles.logoMark} />
        NOIR.DEV
      </div>
      <ul className={styles.links}>
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} className={styles.link}>
              // {l.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.statusGroup}>
        <div className={styles.clockContainer}>
          <span className={styles.dot} />
          <span className={styles.clockText}>{clock}</span>
          <span className={styles.statusLabel}>&nbsp;// ONLINE</span>
        </div>
        <button onClick={toggleTheme} className={styles.themeBtn}>
          {theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE'}
        </button>
      </div>
    </nav>
  );
}