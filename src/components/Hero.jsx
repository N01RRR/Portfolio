import { personal, terminalLines } from '../data';
import styles from './Hero.module.css';
import Terminal from './Terminal.tsx';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      {/* LEFT */}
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

      {/* RIGHT */}
      <div className={styles.right}>
        
        {/* Terminal panel */}
          <Terminal />

        {/* Stats row */}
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
