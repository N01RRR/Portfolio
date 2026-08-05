import React, { useState, useRef, useEffect } from 'react';
import GIF from 'gifuct-js';
import styles from './Hero.module.css';

// Virtual file system
const VIRTUAL_FILES = {
  'hero': `MEKALA MARUTHI YADAV
Software Engineer // Systems Builder
VIT-AP ↗ 2028`,
  'about': `Computer Science student at VIT-AP University.
Building real infrastructure: self-hosted streaming platform,
homelab, and systems engineering projects.`,
  'skills': `Languages  : Python, Java, C/C++, TypeScript
AI/ML       : DeepFace, MediaPipe, OpenCV, PyTorch
Infra       : Linux, Proxmox, Docker, Kubernetes
Networking  : TCP/IP, DNS, HTTP, nmap, ffuf`,
  'projects': `Project-K        : Self-Hosted Streaming Platform
Smart-Desk      : Emotion & Attention Monitor
Project-Osiris  : Global Intelligence Dashboard
Project-C       : Self-Hosted Cloud Platform`,
  'contact': `Email   : maruthiyadav5000@gmail.com
GitHub  : github.com/N01RRR
LinkedIn: mekala-maruthi-yadav`
};

// ── High-quality fallback ASCII art ──
const FALLBACK_ASCII = `
   ███████╗██╗  ██╗████████╗███████╗███╗   ██╗██████╗ ███████╗██████╗ 
   ██╔════╝╚██╗██╔╝╚══██╔══╝██╔════╝████╗  ██║██╔══██╗██╔════╝██╔══██╗
   █████╗   ╚███╔╝    ██║   █████╗  ██╔██╗ ██║██║  ██║█████╗  ██████╔╝
   ██╔══╝   ██╔██╗    ██║   ██╔══╝  ██║╚██╗██║██║  ██║██╔══╝  ██╔══██╗
   ███████╗██╔╝ ██╗   ██║   ███████╗██║ ╚████║██████╔╝███████╗██║  ██║
   ╚══════╝╚═╝  ╚═╝   ╚═╝   ╚══════╝╚═╝  ╚═══╝╚═════╝ ╚══════╝╚═╝  ╚═╝
`;

export default function Terminal({ state, onClose, onMinimize, onMaximize }) {
  // ── History and input ──
  const [history, setHistory] = useState([
    { type: 'comment', text: '// Interactive Terminal initialized. Type "--help" for commands.' },
    { type: 'cmd', text: '$ whoami' },
    { type: 'out', text: 'mekala_maruthi_yadav' },
    { type: 'cmd', text: '$ cat role.txt' },
    { type: 'out', text: 'B.Tech CSE @ VIT-AP (2024-2028)\nSelf-Taught: Networking · Linux · DevOps' },
    { type: 'cmd', text: '$ systemctl status project-k' },
    { type: 'ok', text: '● project-k.service – ACTIVE (running)' },
    { type: 'out', text: 'Uptime: streaming platform in final dev' },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const [startTime] = useState(Date.now());

  // ── ASCII state ──
  const [asciiDisplay, setAsciiDisplay] = useState(null);   // current frame text
  const [asciiInterval, setAsciiInterval] = useState(null);
  const [isAsciiPlaying, setIsAsciiPlaying] = useState(false);

  const termBodyRef = useRef(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // ── Auto‑scroll ──
  useEffect(() => {
    if (termBodyRef.current) {
      termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight;
    }
  }, [history, asciiDisplay]);

  // ── Matrix animation ──
  useEffect(() => {
    if (!isMatrixActive) return;
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#$%^&*';
    const interval = setInterval(() => {
      let line = '';
      for (let i = 0; i < 45; i++) {
        line += chars.charAt(Math.floor(Math.random() * chars.length)) + ' ';
      }
      setHistory(prev => [...prev.slice(-30), { type: 'matrixText', text: line }]);
    }, 80);
    return () => clearInterval(interval);
  }, [isMatrixActive]);

  // ── Ctrl+C to stop matrix or ascii ──
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 'c') {
        if (isMatrixActive) {
          e.preventDefault();
          setIsMatrixActive(false);
          setHistory(prev => [...prev, { type: 'comment', text: '// Matrix stream stopped.' }]);
        }
        if (isAsciiPlaying) {
          e.preventDefault();
          stopAscii();
          setHistory(prev => [...prev, { type: 'comment', text: '// ASCII animation stopped.' }]);
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMatrixActive, isAsciiPlaying]);

  // ── Cleanup ASCII interval on unmount ──
  useEffect(() => {
    return () => {
      if (asciiInterval) clearInterval(asciiInterval);
    };
  }, [asciiInterval]);

  // ── Frame → ASCII converter ──
  const convertFrameToAscii = (pixels, width, height) => {
    const chars = '@%#*+=-:. ';
    const targetWidth = Math.min(width, 80);
    const targetHeight = Math.floor((height / width) * targetWidth * 0.5);
    const stepX = width / targetWidth;
    const stepY = height / targetHeight;
    let ascii = '';
    for (let y = 0; y < targetHeight; y++) {
      for (let x = 0; x < targetWidth; x++) {
        const px = Math.floor(x * stepX);
        const py = Math.floor(y * stepY);
        const idx = (py * width + px) * 4;
        const r = pixels[idx] || 0;
        const g = pixels[idx + 1] || 0;
        const b = pixels[idx + 2] || 0;
        const brightness = (r + g + b) / 3;
        const charIndex = Math.floor((brightness / 255) * (chars.length - 1));
        ascii += chars[charIndex];
      }
      ascii += '\n';
    }
    return ascii;
  };

  // ── Load GIF with fallback ──
  const loadGifAndConvert = async (url) => {
    try {
      console.log('🔍 Fetching GIF from:', url);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const buffer = await response.arrayBuffer();
      const gif = GIF(buffer);
      const frames = gif.decompressFrames(true);
      const converted = frames.map(frame => {
        const { pixels, width, height } = frame;
        return convertFrameToAscii(pixels, width, height);
      });
      console.log(`✅ Loaded ${converted.length} frames`);
      return converted;
    } catch (err) {
      console.warn('⚠️ GIF loading failed, using fallback:', err);
      return [FALLBACK_ASCII]; // fallback is a single frame
    }
  };

  // ── Start ASCII animation ──
  const startAscii = async (url) => {
    if (isAsciiPlaying) return;
    const gifUrl = url || '/images/ascii-magic-1.gif';
    const frames = await loadGifAndConvert(gifUrl);
    if (!frames || frames.length === 0) {
      setHistory(prev => [...prev, { type: 'err', text: 'Failed to load GIF and no fallback available.' }]);
      return;
    }
    setAsciiDisplay(frames[0]);
    setIsAsciiPlaying(true);

    const interval = setInterval(() => {
      // Cycle frames
      setAsciiDisplay(prev => {
        const currentIndex = frames.indexOf(prev);
        const nextIndex = (currentIndex + 1) % frames.length;
        return frames[nextIndex];
      });
    }, 120); // ~8 fps – adjust for clarity
    setAsciiInterval(interval);
  };

  const stopAscii = () => {
    if (asciiInterval) {
      clearInterval(asciiInterval);
      setAsciiInterval(null);
    }
    setAsciiDisplay(null);
    setIsAsciiPlaying(false);
  };

  // ── Command handler ──
  const handleCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;
    if (isMatrixActive) setIsMatrixActive(false);
    if (isAsciiPlaying) stopAscii();

    const parts = trimmed.split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    const newLines = [{ type: 'cmd', text: `$ ${trimmed}` }];

    if (cmd === 'clear') { setHistory([]); setAsciiDisplay(null); return; }

    if (cmd === '--help' || cmd === 'help') {
      newLines.push(
        { type: 'out', text: 'Available commands:' },
        { type: 'out', text: '  --help, help       - Display all commands' },
        { type: 'out', text: '  ls -la             - List virtual files' },
        { type: 'out', text: '  cat <file>         - Show contents of a virtual file' },
        { type: 'out', text: '  time               - Show current system time' },
        { type: 'out', text: '  date               - Show current system date' },
        { type: 'out', text: '  ascii [url]        - Display animated ASCII (GIF or fallback)' },
        { type: 'out', text: '  matrix             - Toggle Matrix rain' },
        { type: 'out', text: '  whoami             - Display identity' },
        { type: 'out', text: '  clear              - Clear terminal' }
      );
    } else if (cmd === 'ls' && args[0] === '-la') {
      newLines.push(
        { type: 'out', text: 'drwxr-xr-x 2 noir noir 4096 Aug  3 03:32 .' },
        ...Object.keys(VIRTUAL_FILES).map(f =>
          ({ type: 'out', text: `-rw-r--r-- 1 noir noir  ${String(VIRTUAL_FILES[f].length).padStart(4, ' ')} Aug  3 03:32 ${f}` })
        )
      );
    } else if (cmd === 'cat' && args[0]) {
      const filename = args[0];
      if (VIRTUAL_FILES[filename]) {
        newLines.push({ type: 'out', text: VIRTUAL_FILES[filename] });
      } else {
        newLines.push({ type: 'err', text: `cat: ${filename}: No such file` });
      }
    } else if (cmd === 'time') {
      newLines.push({ type: 'ok', text: `🕒 ${new Date().toLocaleTimeString()}` });
    } else if (cmd === 'date') {
      newLines.push({ type: 'ok', text: `📅 ${new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}` });
    } else if (cmd === 'ascii') {
      const url = args[0] || '/images/ascii-magic-1.gif';
      setHistory(prev => [...prev, ...newLines, { type: 'comment', text: `// Loading from ${url}...` }]);
      startAscii(url);
      return; // animation will update asciiDisplay
    } else if (cmd === 'matrix') {
      newLines.push({ type: 'comment', text: '// Matrix rain started. Press Ctrl+C to stop.' });
      setIsMatrixActive(true);
    } else if (cmd === 'whoami') {
      newLines.push({ type: 'out', text: 'mekala_maruthi_yadav // Software Engineer & Systems Builder' });
    } else {
      newLines.push({ type: 'err', text: `bash: command not found: ${cmd}. Type "--help" for available commands.` });
    }

    setHistory(prev => [...prev, ...newLines]);
    setCmdHistory(prev => [...prev, trimmed]);
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputVal(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div
      className={`${styles.terminal} ${state === 'maximized' ? styles.terminalMaximized : ''}`}
      onClick={() => inputRef.current?.focus()}
    >
      <div className={styles.termHeader}>
        <span className={styles.termTitle}>noir@system – bash</span>
        <div className={styles.termDots}>
          <span className={styles.dotRed} onClick={onClose} title="Close terminal" />
          <span className={styles.dotYellow} onClick={onMaximize} title="Maximize terminal" />
          <span className={styles.dotGreen} onClick={onMinimize} title="Minimize terminal" />
        </div>
      </div>
      <div className={styles.termBody} ref={termBodyRef}>
        {history.map((line, i) => (
          <div key={i} style={{ whiteSpace: 'pre-wrap' }}>
            <span className={styles[line.type] || styles.out}>{line.text}</span>
          </div>
        ))}
        {/* Display the current ASCII frame if present */}
        {asciiDisplay && (
          <div style={{ whiteSpace: 'pre-wrap' }}>
            <span className={styles.ascii}>{asciiDisplay}</span>
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', marginTop: '4px' }}>
          <span className={styles.cmd}>$&nbsp;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'inherit',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              width: '100%',
              padding: 0,
              margin: 0,
            }}
            autoFocus
            spellCheck={false}
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}