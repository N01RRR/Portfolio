import { skills } from '../data';
import styles from './Skills.module.css';

function SkillCard({ skill }) {
  return (
    <div className={styles.card}>
      <p className={styles.category}>{skill.category}</p>
      <p className={styles.name}>{skill.name}</p>

      <div className={styles.barWrap}>
        <div className={styles.bar} style={{ width: `${skill.pct}%` }} />
        <span className={styles.pct}>{skill.pct}%</span>
      </div>

      <div className={styles.tags}>
        {skill.tags.map((t) => (
          <span key={t} className={styles.tag}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper">
      <div className="section-header">
        <span className="section-title" data-index="01">Technical Skills</span>
        <span className="section-count">{skills.length.toString().padStart(2,'0')} DOMAINS</span>
      </div>

      <div className={`section-body ${styles.grid}`}>
        {skills.map((s) => <SkillCard key={s.name} skill={s} />)}
      </div>
    </section>
  );
}
