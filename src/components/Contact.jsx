import { personal } from '../data';
import styles from './Contact.module.css';

const contactItems = [
  { label: 'Email',    val: personal.email,          href: `mailto:${personal.email}` },
  { label: 'GitHub',   val: personal.githubHandle,   href: personal.github },
  { label: 'LinkedIn', val: personal.linkedinHandle, href: personal.linkedin },
  { label: 'Instagram',   val: personal.instagramHandle,   href: personal.instagram },
  { label: 'Location', val: personal.location },
  { label: 'Status',   val: 'Open to Internships // 2027', green: true },
];

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.left}>
        <p className="eyebrow">Ready to connect</p>
        <h2 className={styles.headline}>
          Let's build<br /><span>something real.</span>
        </h2>
        <p className={styles.sub}>
          I'm open to internship opportunities, collaborative projects, and
          engineering conversations. If you're building something with real
          infrastructure or systems depth — reach out.
        </p>
        <a href={`mailto:${personal.email}`} className="btn-primary">
          Send a Message
        </a>
      </div>

      <div className={styles.right}>
        {contactItems.map((item) => (
          <div key={item.label} className={styles.item}>
            <span className={styles.icon}>{item.label}</span>
            <span
              className={styles.val}
              style={item.green ? { color: '#00ff88' } : {}}
            >
              {item.href
                ? <a href={item.href} target="_blank" rel="noreferrer">{item.val}</a>
                : item.val}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
