export interface ProjectSystem {
  index: string;
  name: string;
  tagline: string;
  description: string;
  techDescription: string;
  metrics: string[];
  techMetrics: string[];
  stack: string[];
  videoSrc: string;
  screenshotSrc?: string;
  repoUrl: string;
  liveUrl?: string;
  domainLabel: string;
}

export interface ArenaCard {
  title: string;
  description: string;
  meta: string;
  url?: string;
}

export interface StackQuadrant {
  category: string;
  items: string[];
  iconKey: 'languages' | 'frontend' | 'backend' | 'infra';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryClip {
  id: string;
  src: string;
  alt: string;
  aspect: 'square' | 'portrait';
}

export const PROFILE = {
  handlePrimary: 'apocalypse',
  handleSecondary: 'aviral',
  name: 'Aviral Joshi',
  role: 'Software Engineer · Building web apps & AI tools',
  bio: 'I build fast, reliable web apps and AI tools used by real teams — from live dashboards handling 100,000+ actions to secure digital document systems. Computer Science student at IIIT Nagpur and Head of Tech Ops at Elevate.',
  education: 'IIIT Nagpur · B.Tech CSE (CGPA 8.2/10)',
  email: 'aviral270406@gmail.com',
  githubUsername: 'aviraL27',
  githubUrl: 'https://github.com/aviraL27',
  linkedinUrl: 'https://www.linkedin.com/in/aviral-joshi-a98a67373/',
  discordUrl: 'https://discord.com/users/460646619805646849',
  portfolioUrl: 'https://portfolio-aviral-dfix.vercel.app',
  stats: [
    '1,900+ coding challenges solved · National Hackathon Winner',
    'Head of Tech Ops @ Elevate · IIIT Nagpur',
  ],
};

export const TERMINAL_TABS = [
  {
    id: 'mail',
    label: 'Contact',
    command: 'aviral270406@gmail.com',
  },
  {
    id: 'about',
    label: 'Summary',
    command: 'CS @ IIIT Nagpur · Open to Software & AI builds',
  },
  {
    id: 'cli',
    label: 'CLI',
    command: 'curl -s https://api.github.com/users/aviraL27 | jq ".login,.public_repos"',
  },
] as const;

export const HERO_FIGURE_VIDEO = '/media/crimson-mask.mp4';

export const SYSTEMS: ProjectSystem[] = [
  {
    index: '#1',
    name: 'Multi-Tenant LLM Gateway',
    tagline: 'Unified control center for companies using AI models.',
    description:
      'One control center for teams using AI models (ChatGPT, Claude, Gemini) — tracks spending, protects private details, and automatically switches backups so apps never go down.',
    techDescription:
      'Self-hostable multi-tenant gateway featuring API key management, SSE streaming proxying, automatic provider/model fallback, BullMQ async logging, PII redaction, and budget enforcement for 10+ isolated tenants.',
    metrics: ['40% fewer outages', '25% faster replies', '10+ teams'],
    techMetrics: ['40% fewer failures', '50% higher throughput', '25% lower latency'],
    stack: ['TypeScript', 'Node.js', 'Express', 'Redis', 'BullMQ', 'TimescaleDB'],
    videoSrc: '/media/gateway-coin.mp4',
    repoUrl: 'https://github.com/aviraL27/llm-gateway',
    liveUrl: 'https://llm-gateway-frontend-self.vercel.app',
    domainLabel: 'llm-gateway-frontend-self.vercel.app',
  },
  {
    index: '#2',
    name: 'Analytiq',
    tagline: 'Live, privacy-first analytics for websites.',
    description:
      'A privacy-friendly live dashboard showing how visitors use a website or app in real time — built to handle 100,000+ actions smoothly without tracking personal identities.',
    techDescription:
      'End-to-end multi-tenant analytics platform with a lightweight browser SDK, Redis-buffered ingestion API, BullMQ worker pipeline, TimescaleDB hypertables, Row-Level Security (RLS), IP anonymization, and Socket.io streams.',
    metrics: ['100K+ actions', '70% faster updates', 'Privacy-first'],
    techMetrics: ['100K+ ingestion capacity', '60% write speedup', '70% faster live UI'],
    stack: ['React', 'TypeScript', 'PostgreSQL', 'TimescaleDB', 'BullMQ', 'Socket.io'],
    videoSrc: '/media/analytiq-blobs.mp4',
    repoUrl: 'https://github.com/aviraL27/analysis-platform',
    domainLabel: 'github.com/aviraL27/analysis-platform',
  },
  {
    index: '#3',
    name: 'SatyaPramaan',
    tagline: 'Tamper-proof digital certificate & document verification.',
    description:
      'Helps schools and organizations issue tamper-proof digital certificates and verify whether any uploaded document is authentic in seconds.',
    techDescription:
      'Full-stack credential lifecycle platform supporting issuance, versioning, QR validation, and revocation workflows for 3 user roles — backed by Redis async OCR workers, Firebase RBAC, and trust scoring.',
    metrics: ['55% faster checks', 'Role-based access', 'Audit trail'],
    techMetrics: ['55% faster OCR', '100% route security', '45% verification lift'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Firebase'],
    videoSrc: '/media/satya-skull.mp4',
    repoUrl: 'https://github.com/aviraL27/SatyaPramaan',
    liveUrl: 'https://digisecure-frontend.netlify.app/',
    domainLabel: 'digisecure-frontend.netlify.app',
  },
  {
    index: '#4',
    name: 'ReadEasy',
    tagline: 'Clean PDF restyling directly inside your browser.',
    description:
      'Cleans up and restyles dense, hard-to-read PDFs into crisp pages right inside your browser — nothing is ever uploaded to any external server.',
    techDescription:
      'Zero-upload client-side PDF restyling workspace that transforms dense documents into readable dark/editorial typography themes completely offline in the browser with vector precision.',
    metrics: ['100% private', 'Works offline', 'Crisp text'],
    techMetrics: ['100% local execution', 'Vector sharpness', 'Zero data leakage'],
    stack: ['TypeScript', 'React', 'PDF.js', 'Tailwind CSS'],
    videoSrc: '/media/readeasy-thermal.mp4',
    repoUrl: 'https://github.com/aviraL27/ReadEasy',
    liveUrl: 'https://edit-pdf-xi.vercel.app',
    domainLabel: 'edit-pdf-xi.vercel.app',
  },
  {
    index: '#5',
    name: 'FleetTrack',
    tagline: 'Live command map for vehicles and team dispatches.',
    description:
      'A live operations dashboard for tracking vehicles, routes, and team dispatches in one clear view with secure team accounts.',
    techDescription:
      'Real-time fleet operations platform with live tracking visualization, OTP-backed recovery, role-scoped tenant isolation, and responsive dispatch workflows built on Node.js, Express, and MongoDB.',
    metrics: ['Live tracking', 'Multi-team', 'OTP security'],
    techMetrics: ['Multi-tenant ops', 'OTP verification', 'Live dispatch UI'],
    stack: ['React', 'Express', 'MongoDB', 'Node.js'],
    videoSrc: '/media/fleet-archer.mp4',
    repoUrl: 'https://github.com/aviraL27/FleetTrack',
    liveUrl: 'https://fleettrack202.netlify.app/',
    domainLabel: 'fleettrack202.netlify.app',
  },
  {
    index: '#6',
    name: '3D UPLIN & IssuePilot',
    tagline: 'Award-winning hackathon tools for 3D maps & open source.',
    description:
      'Award-winning national hackathon builds: a 3D city map twin for planning and a smart finder that matches software contributors with real open-source tasks.',
    techDescription:
      'Built 3D UPLIN (Smart India Hackathon geospatial 3D digital twin with Three.js & Spatial AI), NYAYA AI legal semantic search, and IssuePilot for discovering real contributor-ready GitHub issues.',
    metrics: ['National Winner', '3D city twin', 'Open-source tool'],
    techMetrics: ['National Hackathon wins', 'Spatial 3D twin', 'OSS issue verdicts'],
    stack: ['Python', 'Three.js', 'TypeScript', 'FastAPI', 'Vector DB'],
    videoSrc: '/media/uplin-hand.mp4',
    repoUrl: 'https://github.com/aviraL27/issue-pilot',
    liveUrl: 'https://issue-pilot-zeta.vercel.app',
    domainLabel: 'issue-pilot-zeta.vercel.app',
  },
];

export const ARENA_CARDS: ArenaCard[] = [
  {
    title: 'Head of Technical Operations — Elevate',
    description:
      'Leading software projects, technical workshops, and engineering teams at Elevate, the web development club at IIIT Nagpur.',
    meta: 'IIIT Nagpur · Aug 2026 – Present',
    url: 'https://github.com/aviraL27',
  },
  {
    title: '1,900+ Coding Problems & National Hackathon Winner',
    description:
      'Solved over 1,900 algorithmic problem-solving challenges and won multiple national-level hackathons building practical AI and web products.',
    meta: 'Problem Solving · Product Engineering',
  },
];

export const STACK_QUADRANTS: StackQuadrant[] = [
  {
    category: 'Languages',
    items: ['C++', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML / CSS'],
    iconKey: 'languages',
  },
  {
    category: 'Frontend & Motion',
    items: ['React.js', 'Vite', 'Tailwind CSS', 'Zustand', 'Lenis'],
    iconKey: 'frontend',
  },
  {
    category: 'Backend & Queues',
    items: ['Node.js', 'Express.js', 'FastAPI', 'BullMQ', 'Socket.io', 'SSE'],
    iconKey: 'backend',
  },
  {
    category: 'Data & Infrastructure',
    items: ['PostgreSQL', 'TimescaleDB', 'Redis', 'MongoDB', 'Supabase', 'Docker · Vercel'],
    iconKey: 'infra',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Why does the name switch between "apocalypse" and "aviral"?',
    answer:
      'apocalypse has been my online builder handle for years, while Aviral Joshi is my real name — the header animation connects both identities.',
  },
  {
    question: 'What kind of work do you build?',
    answer:
      'I build dependable web apps, AI tools, and behind-the-scenes systems that stay fast and reliable even when thousands of people use them at once.',
  },
  {
    question: 'Are you open to internships or collaborations?',
    answer:
      'Yes. I am studying Computer Science at IIIT Nagpur and actively open to software engineering internships, product builds, and collaborations.',
  },
];

export const GALLERY_CLIPS: GalleryClip[] = [
  {
    id: 'clip-hound',
    src: '/media/hound-editorial.mp4',
    alt: 'Editorial greyhound engraving loop',
    aspect: 'portrait',
  },
  {
    id: 'clip-castle',
    src: '/media/nocturne-castle.mp4',
    alt: 'Nocturne stained-glass mosaic loop',
    aspect: 'square',
  },
];
