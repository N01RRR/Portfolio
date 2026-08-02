import styles from './Footer.module.css';

export default function Footer() {
  const today = new Date().toISOString().split('T')[0];
  return (
    <footer className={styles.footer}>
      <span className={styles.mono}>© 2026 MEKALA MARUTHI YADAV — NOIR.DEV</span>
      <span className={styles.mono}>BUILD 001 // SYSTEM TERMINAL</span>
      <span className={styles.mono}>{today}</span>
    </footer>
  );
}
