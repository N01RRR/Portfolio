// ─────────────────────────────────────────────────────────────
//  PORTFOLIO DATA
//  Edit this file to update all content on the site.
// ─────────────────────────────────────────────────────────────

export const personal = {
  name:      'MEKALA MARUTHI YADAV',
  nameShort: 'MMY',
  role:      'Software Engineer // Systems Builder // VIT-AP ↗ 2028',
  location:  'Hyderabad, India',
  email:     'maruthiyadav5000@gmail.com',
  github:    'https://github.com/N01RRR',
  githubHandle: 'github.com/N01RRR',
  linkedin:  'https://linkedin.com/in/mekala-maruthi-yadav24a42b331',
  linkedinHandle: 'mekala-maruthi-yadav',
  instagram: 'https://www.instagram.com/primordial_nowayr/',
  instagramHandle: 'primordial_nowayr',
  degree:    'B.Tech CSE — VIT-AP',
  cgpa:      '7.49 / 10 (4 sems)',
  grad:      'May 2028',
  about: [
    `I'm a Computer Science student at <strong>VIT-AP University</strong> (graduating 2028), working at the intersection of software engineering, AI/ML, and infrastructure. My work isn't just coursework — I build and operate <strong>real infrastructure</strong>: a self-hosted streaming platform running on a Proxmox-virtualized Ubuntu Server, managed entirely by me.`,
    `I think in systems. Whether it's designing a multi-process AI pipeline, architecting a self-hosted Linux server, or writing an IEEE-standard SRS document — I approach every problem with <strong>end-to-end ownership</strong> in mind.`,
    `Currently solving <strong>3–5 LeetCode problems daily</strong>, learning PyTorch, and pushing Project-K toward its first public release. I'm targeting engineering roles where I can touch real systems — not just the surface layer.`,
  ],
  stats: [
    { value: '02',   label: 'Projects Live',    accent: true  },
    { value: '7.49', label: 'CGPA / 10',        accent: false },
    { value: '∞',    label: 'Problems Solved',  accent2: true },
  ],
};

// ── Terminal lines shown in hero ──────────────────────────────
export const terminalLines = [
  { type: 'comment', text: '// loading profile...' },
  { type: 'cmd',     text: '$ whoami' },
  { type: 'out',     text: 'mekala_maruthi_yadav' },
  { type: 'cmd',     text: '$ cat role.txt' },
  { type: 'out',     text: 'B.Tech CSE @ VIT-AP (2024–2028)' },
  { type: 'out',     text: 'Self-Taught: Networking · Linux · DevOps' },
  { type: 'cmd',     text: '$ systemctl status project-k' },
  { type: 'ok',      text: '● project-k.service — ACTIVE (running)' },
  { type: 'out',     text: '  Uptime: streaming platform in final dev' },
  { type: 'cmd',     text: '$ ls /srv/skills/' },
  { type: 'out',     text: 'Python  Java  React  AI/ML  Linux  Docker' },
  { type: 'cmd',     text: '$ _',  cursor: true },
];

// ── Skills ────────────────────────────────────────────────────
export const skills = [
  {
    category: 'Languages',
    name:     'Python · Java · C / C++ · Spring Boot',
    pct:      82,
    tags:     ['Python', 'Java', 'C', 'C++', 'Spring Boot'],
  },
  {
    category: 'AI / ML & Vision',
    name:     'Computer Vision & ML',
    pct:      74,
    tags:     ['DeepFace', 'FER', 'MediaPipe', 'OpenCV', 'NumPy', 'Pandas', 'PyTorch ↗'],
  },
  {
    category: 'Systems & Infrastructure',
    name:     'Linux · Proxmox · Docker',
    pct:      68,
    tags:     ['Ubuntu Server', 'Proxmox VE', 'Docker', 'fstab / disk mgmt', 'systemd'],
  },
  {
    category: 'Networking',
    name:     'TCP/IP · DNS · HTTP',
    pct:      60,
    tags:     ['TCP/IP', 'DNS', 'HTTP', 'nmap', 'ffuf'],
  },
  {
    category: 'CS Foundations',
    name:     'DSA · OOP · Algorithms',
    pct:      78,
    tags:     ['Arrays', 'Trees', 'Graphs', 'OOP', 'Recursion'],
  },
  {
    category: 'Frontend & Tools',
    name:     'React · Figma · Git · VS Code',
    pct:      70,
    tags:     ['React', 'Figma', 'Git', 'GitHub', 'VS Code', 'IntelliJ'],
  },
];

// ── Projects ──────────────────────────────────────────────────
export const projects = [
  {
    index:    'PROJECT // 001',
    badge:    'Completed',
    badgeClass: 'badge-complete',
    featured: true,
    title:    'Smart Desk Companion',
    subtitle: '// Real-Time Emotion & Attention Monitor',
    desc:     'Multi-process Python system integrating 3 independent AI modules (emotion classification, gaze tracking, hand proximity) running concurrently on embedded hardware. Implements CNN-based emotion recognition (7 classes), landmark-based attention monitoring via MediaPipe, and an event-driven feedback layer controlling LEDs, OLED displays, and TTS output.',
    note:     'A real systems design problem: IPC, real-time scheduling, and ML inference latency on constrained hardware — shipped as a functional standalone device.',
    stack:    ['Python', 'DeepFace', 'MediaPipe', 'OpenCV', 'FER', 'Raspberry Pi'],
    links:    [
      { label: 'GitHub', href: 'https://github.com/N01RRR/Smart-Desk-Companion' },
    ],
  },
  {
    index:    'PROJECT // 002',
    badge:    'Final Dev',
    badgeClass: 'badge-final',
    featured: true,
    title:    'Project-K',
    subtitle: '// Self-Hosted Streaming Platform',
    desc:     'A full-stack online streaming platform — designed in Figma, deployed on infrastructure I personally built and administer. The platform runs on a Proxmox-virtualized Ubuntu Server with Docker Compose orchestrating the application stack. The primary database and all storage are managed entirely by me, with no third-party hosting.',
    note:     'Authored a formal IEEE 29148-aligned SRS covering network architecture, VLAN design, firewall policy, and operational runbook — treating the platform as a production engineering project.',
    stack:    ['Linux', 'Proxmox VE', 'Docker', 'Ubuntu Server', 'Figma', 'Self-Hosted DB'],
    links:    [
      { label: 'GitHub', href: 'https://github.com/N01RRR/Project-Kronos' },
      { label: 'SRS Docs', href: '#' },
    ],
  },
  {
    index:    'PROJECT // 003',
    badge:    'Allocating Resources',
    badgeClass: 'badge-final',
    featured: false,
    title:    'Project-O',
    subtitle: '// Self-Hosted Application for Open-Source Project Osiris',
    desc:     'Project Osiris is an open-source global intelligence dashboard designed to aggregate and visualize live geospatial datasets—including real-time flight tracking, satellite telemetry, and conflict zones—on an interactive 3D map. Technical Architecture & Core Features are Cross-Platform, Self-Hosted, Offline & Network Security Tools , Data Management & Retention and Custom Tool Integration.',
    note:     'Authored a formal IEEE 29148-aligned SRS covering network architecture, VLAN design, firewall policy, and operational runbook — treating the platform as a production engineering project.',
    stack:    ['Linux', 'Proxmox VE', 'Docker', 'Ubuntu Server', 'Figma', 'Self-Hosted DB'],
    links:    [
      { label: 'GitHub', href: 'https://github.com/N01RRR' },
      { label: 'Original Developer', href: 'https://github.com/simplifaisoul/osiris' },
      { label: 'Live Website', href: 'https://osirisai.live/?layers=maritime,cctv,live_news,news_intel,earthquakes,global_incidents,day_night,cables,sdk_sea,sdk_air,sdk_naval' },
      { label: 'SRS Docs', href: '#' },
    ],
  },
  {
    index:    'PROJECT // 004',
    badge:    'Idea Stage',
    badgeClass: 'badge-final',
    featured: false,
    title:    'Project-C',
    subtitle: '// Self-Hosted Cloud Platform',
    desc:     'A full-stack online cloud platform — designed in Figma, deployed on infrastructure that I will personally build and administer. The platform will run on a Proxmox-virtualized Ubuntu Server with Docker Compose orchestrating the application stack. The primary database and all storage will be managed entirely by me, with no third-party hosting.',
    note:     'Authored a formal IEEE 29148-aligned SRS covering network architecture, VLAN design, firewall policy, and operational runbook — treating the platform as a production engineering project.',
    stack:    ['Linux', 'Proxmox VE', 'Docker', 'Ubuntu Server', 'Figma', 'Self-Hosted DB'],
    links:    [
      { label: 'GitHub', href: 'https://github.com/N01RRR' },
      { label: 'SRS Docs', href: '#' },
    ],
  },
];

// ── Experience / Education ────────────────────────────────────
export const experience = [
  {
    date:   '2024 → 2028',
    place:  'VIT-AP University\nAmaravati, India',
    title:  'B.Tech — Computer Science & Engineering',
    desc:   'CGPA 7.49 / 10 across 4 semesters. Core coursework: DSA, AI, OOP, Engineering Mathematics, Machine Learning (ongoing). Active in self-directed infrastructure and systems learning beyond the formal curriculum.',
    tags:   ['DSA', 'AI', 'OOP', 'Machine Learning', 'Engineering Math'],
  },
  {
    date:   '2026',
    place:  'Anthropic',
    title:  'Claude Code in Action — Certification',
    desc:   "Completed Anthropic's hands-on course covering Claude Code for AI-assisted software development workflows.",
    tags:   ['Claude Code', 'AI-Assisted Dev'],
  },
  {
    date:   '2025 → Now',
    place:  'Self-Directed',
    title:  'Homelab Infrastructure Engineering',
    desc:   'Independently designed, deployed, and operate a Proxmox VE homelab environment including OPNsense, Docker, Ubuntu Server, and multiple self-hosted services. Authored a full IEEE 29148-aligned SRS for the infrastructure project.',
    tags:   ['Proxmox VE', 'OPNsense', 'Docker', 'WireGuard', 'Linux Admin', 'IEEE 29148'],
  },
  {
    date:   'Daily',
    place:  'LeetCode',
    title:  'Competitive Problem Solving',
    desc:   'Solving 3–5 DSA problems daily across arrays, linked lists, trees, and graphs — targeting top-tier engineering interview bars.',
    tags:   ['Arrays', 'Trees', 'Graphs', 'Dynamic Programming'],
  },
];
