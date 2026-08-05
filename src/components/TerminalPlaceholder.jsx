import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { TextureLoader } from 'three';
import styles from './Hero.module.css';

// Earth texture URL (high-res)
const EARTH_TEXTURE = 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg';

function Earth({ theme }) {
  const meshRef = useRef();
  const texture = useLoader(TextureLoader, EARTH_TEXTURE);

  useFrame(() => {
    meshRef.current.rotation.y += 0.0015; // slow rotation
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.8, 64, 64]} />
      <meshStandardMaterial map={texture} roughness={0.3} metalness={0.1} />
    </mesh>
  );
}

export default function TerminalPlaceholder({ onReopen }) {
  const [theme, setTheme] = useState('dark');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const updateTheme = () => {
      const attr = document.documentElement.getAttribute('data-theme');
      setTheme(attr || 'dark');
    };
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const toggleFullscreen = () => setIsFullscreen(!isFullscreen);

  return (
    <div
      className={`${styles.terminalPlaceholder} ${isFullscreen ? styles.placeholderFullscreen : ''}`}
    >
      <div className={styles.canvasWrapper}>
        <Canvas camera={{ position: [0, 0, 4.5] }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[2, 2, 2]} intensity={1.2} />
          <Earth theme={theme} />
          <OrbitControls
            enableZoom={true}
            enablePan={true}
            zoomSpeed={1.2}
            minDistance={2.5}
            maxDistance={10}
            rotateSpeed={0.8}
          />
        </Canvas>
      </div>
      <div className={styles.placeholderControls}>
        <button onClick={onReopen} className="btn-primary">
          Open Terminal
        </button>
        <button onClick={toggleFullscreen} className="btn-ghost">
          {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        </button>
      </div>
    </div>
  );
}