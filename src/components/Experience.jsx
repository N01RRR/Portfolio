import { experience } from '../data';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className="section-wrapper">
      <div className="section-header">
        <span className="section-title" data-index="03">Education &amp; Activity</span>
        <span className="section-count">TIMELINE.LOG</span>
      </div>

      <div className={`section-body ${styles.list}`}>
        {experience.map((e, i) => (
          <div key={i} className={styles.row}>
            <div className={styles.left}>
              <span className={styles.date}>{e.date}</span>
              {e.place.split('\n').map((line, j) => (
                <span key={j} className={styles.place}>{line}</span>
              ))}
            </div>
            <div className={styles.right}>
              <h3 className={styles.title}>{e.title}</h3>
              <p className={styles.desc}>{e.desc}</p>
              <div className={styles.tags}>
                {e.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
