import React, { useEffect, useState } from 'react';
import styles from './LoadingScreen.module.css';

export default function LoadingScreen({ onLoaded }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoaded, 400);
          return 100;
        }
        return prev + 4; // speed
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onLoaded]);

  return (
    <div className={styles.loader}>
      <div className={styles.orbital}>
        <div className={styles.core}></div>
        <div className={styles.ring}></div>
        <div className={styles.ring2}></div>
        <div className={styles.ring3}></div>
      </div>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>
      <p className={styles.status}>INITIALIZING SYSTEMS... {progress}%</p>
      <div className={styles.dots}>
        <span></span><span></span><span></span>
      </div>
    </div>
  );
}