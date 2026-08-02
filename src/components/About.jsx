import { personal } from '../data';
import styles from './About.module.css';

const details = [
  { key: 'Location', val: personal.location },
  { key: 'Degree',   val: personal.degree   },
  { key: 'CGPA',     val: personal.cgpa     },
  { key: 'Grad',     val: personal.grad     },
  { key: 'Email',    val: personal.email,   href: `mailto:${personal.email}` },
  { key: 'GitHub',   val: personal.githubHandle, href: personal.github },
];

export default function About() {
  return (
    <section id="about" className="section-wrapper">
      <div className="section-header">
        <span className="section-title" data-index="00">About</span>
        <span className="section-count">IDENTITY.LOG</span>
      </div>

      <div className={`section-body ${styles.grid}`}>
        {/* Text column */}
        <div className={styles.text}>
          {personal.about.map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </div>

        {/* Details sidebar */}
        <div className={styles.details}>
          {details.map((d) => (
            <div key={d.key} className={styles.detailRow}>
              <span className={styles.key}>{d.key}</span>
              <span className={styles.val}>
                {d.href
                  ? <a href={d.href} target="_blank" rel="noreferrer">{d.val}</a>
                  : d.val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
