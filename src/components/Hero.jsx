import { useState } from 'react';
import { personal } from '../data';
import styles from './Hero.module.css';
import Terminal from './Terminal';
import TerminalPlaceholder from './TerminalPlaceholder';

export default function Hero() {
  const [termState, setTermState] = useState('open'); // 'open' | 'minimized' | 'closed' | 'maximized'

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.left}>
        <p className="eyebrow">Portfolio // Hyderabad, India</p>
        <h1 className={styles.name}>
          MEKALA<br />MARUTHI<br />YADAV
        </h1>
        <p className={styles.role}>{personal.role}</p>
        <div className={styles.cta}>
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact"  className="btn-ghost">Get in Touch</a>
        </div>
      </div>

      <div className={styles.right}>
        {/* Render terminal only if open or maximized */}
        {termState === 'open' || termState === 'maximized' ? (
          <Terminal
            state={termState}
            onClose={() => setTermState('closed')}
            onMinimize={() => setTermState('minimized')}
            onMaximize={() => setTermState(prev => prev === 'maximized' ? 'open' : 'maximized')}
          />
        ) : (
          <TerminalPlaceholder onReopen={() => setTermState('open')} />
        )}

        {/* Stats row – always visible */}
        <div className={styles.statRow}>
          {personal.stats.map((s, i) => (
            <div key={i} className={styles.statBlock}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}