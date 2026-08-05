import { useParams, Link } from 'react-router-dom';
import { projects } from '../data';
import styles from './ProjectDetail.module.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => 
    p.title.toLowerCase().replace(/ /g, '-') === id
  );

  if (!project) {
    return (
      <div className={styles.notFound}>
        <h2>Project not found</h2>
        <Link to="/" className="btn-ghost">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className={styles.detail}>
      <Link to="/" className="btn-ghost" style={{ marginBottom: '20px', display: 'inline-block' }}>
        ← Back to Portfolio
      </Link>
      <h1 className={styles.title}>{project.title}</h1>
      <p className={styles.subtitle}>{project.subtitle}</p>
      
      <div className={styles.content}>
        <section className={styles.section}>
          <h2>Overview</h2>
          <p>{project.overview || project.desc}</p>
        </section>

        {project.challenges && (
          <section className={styles.section}>
            <h2>Challenges</h2>
            <p>{project.challenges}</p>
          </section>
        )}

        {project.outcome && (
          <section className={styles.section}>
            <h2>Outcome</h2>
            <p>{project.outcome}</p>
          </section>
        )}

        <section className={styles.section}>
          <h2>Tech Stack</h2>
          <div className={styles.stack}>
            {(project.techDetails ? project.techDetails.split(', ') : project.stack).map(tag => (
              <span key={tag} className="stack-tag">{tag}</span>
            ))}
          </div>
        </section>

        <div className={styles.links}>
          {project.links.map(link => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="project-link">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}