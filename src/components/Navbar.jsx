import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const links = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Navbar() {
  const [clock, setClock] = useState('--:--:--');

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString('en-GB', { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <span className={styles.logoMark} />
        NOIR.DEV
      </div>

      <ul className={styles.links}>
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} className={styles.link}>
              {l}
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.status}>
        <span className={styles.dot} />
        <span>{clock}</span>
        <span style={{ color: 'var(--muted)' }}>&nbsp;// SYSTEM ONLINE</span>
      </div>
    </nav>
  );
}
