import { useNavigate } from 'react-router-dom';
import { projects } from '../data';
import styles from './Projects.module.css';

function ProjectCard({ project }) {
  const navigate = useNavigate();

  const handleClick = () => {
    const slug = project.title.toLowerCase().replace(/ /g, '-');
    navigate(`/project/${slug}`);
  };

  return (
    <div
      className={`${styles.card} ${project.featured ? styles.featured : ''}`}
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
    >
      <div className={styles.meta}>
        <span className={styles.index}>{project.index}</span>
        <span className={`${styles.badge} ${styles[project.badgeClass]}`}>
          {project.badge}
        </span>
      </div>
      <div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.subtitle}>{project.subtitle}</p>
      </div>
      <p className={styles.desc}>{project.desc}</p>
      {project.note && <p className={styles.note}>{project.note}</p>}
      <div className={styles.stack}>
        {project.stack.map((t) => (
          <span key={t} className={styles.stackTag}>{t}</span>
        ))}
      </div>
      <div className={styles.links}>
        {project.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className={styles.link}
            onClick={(e) => e.stopPropagation()} // prevent card click when clicking link
          >
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-wrapper">
      <div className="section-header">
        <span className="section-title" data-index="02">Projects</span>
        <span className="section-count">
          {projects.length.toString().padStart(2, '0')} BUILDS
        </span>
      </div>
      <div className={`section-body ${styles.grid}`}>
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}