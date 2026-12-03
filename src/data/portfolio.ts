export interface ProjectSystem {
  index: string;
  tag: string;
  name: string;
  tagline: string;
  description: string;
  metrics: string[];
  stack: string[];
  videoSrc: string;
  repoUrl: string;
  liveUrl?: string;
  domainLabel: string;
}

export interface HighlightRow {
  title: string;
  detail: string;
  date: string;
  url: string;
}

export interface ArenaCard {
  status: string;
  title: string;
  description: string;
  meta: string;
  url?: string;
}

export interface StackQuadrant {
  category: string;
  summary: string;
  items: string[];
  footerLabel: string;
  iconKey: 'languages' | 'frontend' | 'backend' | 'infra';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArchiveClip {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: 'Systems' | 'ASCII / Dither' | 'Editorial';
  src: string;
  aspect: 'square' | 'portrait';
}

export const PROFILE = {
  handlePrimary: 'apocalypse',
  handleSecondary: 'aviral',
  name: 'Aviral Joshi',
  role: 'Software Engineer, Systems Builder, Competitive Programmer',
  bio: 'I build fault-tolerant AI infrastructure, real-time telemetry pipelines, and full-stack software. Computer Science undergrad at IIIT Nagpur and Head of Technical Operations at Elevate.',
  education: 'IIIT Nagpur · B.Tech CSE (CGPA 8.2/10)',
  email: 'aviral270406@gmail.com',
  githubUsername: 'aviraL27',
  githubUrl: 'https://github.com/aviraL27',
  linkedinUrl: 'https://www.linkedin.com/in/aviral-joshi-a98a67373/',
  discordUrl: 'https://discord.com/users/460646619805646849',
  portfolioUrl: 'https://portfolio-aviral-dfix.vercel.app',
  stats: [
    '1900+ DSA problems · LC 1714 · CC 1452 · CF 1004',
    'National Hackathon Winner · IIIT Nagpur · Elevate Tech Ops',
  ],
};

export const TERMINAL_TABS = [
  {
    id: 'cli',
    label: 'CLI',
    command: 'curl -s https://api.github.com/users/aviraL27 | jq ".login,.public_repos"',
  },
  {
    id: 'git',
    label: 'GitHub',
    command: 'git clone https://github.com/aviraL27/llm-gateway.git',
  },
  {
    id: 'mail',
    label: 'Email',
    command: 'aviral270406@gmail.com',
  },
] as const;

export const HIGHLIGHTS: HighlightRow[] = [
  {
    title: 'Multi-Tenant LLM Gateway — SSE Streaming, Provider Failover & BullMQ Telemetry',
    detail: '40% fewer failed requests · 50% throughput lift · 25% lower average latency',
    date: '2026',
    url: 'https://github.com/aviraL27/llm-gateway',
  },
  {
    title: 'Analytiq — 100K+ Event Ingestion Pipeline with TimescaleDB & Socket.io',
    detail: '60% faster writes · 90% fewer unauthorized requests · 70% faster live refresh',
    date: '2026',
    url: 'https://github.com/aviraL27/analysis-platform',
  },
  {
    title: 'SatyaPramaan — Asynchronous OCR Verification & Cryptographic Audit Ledger',
    detail: '55% faster document processing · 100% RBAC protection across 3 user roles',
    date: '2025',
    url: 'https://github.com/aviraL27/SatyaPramaan',
  },
  {
    title: 'Elevate (IIIT Nagpur) — Head of Technical Operations',
    detail: 'Leading technical operations, engineering workshops, and campus product builds',
    date: '2025 – Present',
    url: 'https://github.com/aviraL27',
  },
];

export const SYSTEMS: ProjectSystem[] = [
  {
    index: '#1',
    tag: '#1 PROXY & ROUTING',
    name: 'Multi-Tenant LLM Gateway',
    tagline: 'Unified inference router across OpenAI, Anthropic & Gemini.',
    description:
      'Self-hostable multi-tenant gateway featuring API key management, SSE streaming proxying, automatic provider/model fallback, BullMQ async logging, PII redaction, and budget enforcement for 10+ isolated tenants.',
    metrics: ['40% fewer failures', '50% higher throughput', '25% lower latency'],
    stack: ['TypeScript', 'Node.js', 'Express', 'Redis', 'BullMQ', 'TimescaleDB'],
    videoSrc: '/media/gateway-coin.mp4',
    repoUrl: 'https://github.com/aviraL27/llm-gateway',
    liveUrl: 'https://llm-gateway-frontend-self.vercel.app',
    domainLabel: 'llm-gateway-frontend-self.vercel.app',
  },
  {
    index: '#2',
    tag: '#2 REALTIME TELEMETRY',
    name: 'Analytiq',
    tagline: 'Privacy-focused analytics SaaS built for 100K+ events.',
    description:
      'End-to-end multi-tenant analytics platform with a lightweight browser SDK, Redis-buffered ingestion API, BullMQ worker pipeline, TimescaleDB hypertables, Row-Level Security (RLS), IP anonymization, and Socket.io streams.',
    metrics: ['100K+ ingestion capacity', '60% write speedup', '70% faster live UI'],
    stack: ['React', 'TypeScript', 'PostgreSQL', 'TimescaleDB', 'BullMQ', 'Socket.io'],
    videoSrc: '/media/analytiq-blobs.mp4',
    repoUrl: 'https://github.com/aviraL27/analysis-platform',
    domainLabel: 'github.com/aviraL27/analysis-platform',
  },
  {
    index: '#3',
    tag: '#3 CRYPTOGRAPHIC TRUST',
    name: 'SatyaPramaan',
    tagline: 'Document issuance, async OCR & tamper audit ledger.',
    description:
      'Full-stack credential lifecycle platform supporting issuance, versioning, QR validation, and revocation workflows for 3 user roles — backed by Redis async OCR workers, Firebase RBAC, and trust scoring.',
    metrics: ['55% faster OCR', '100% route security', '45% verification lift'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Firebase'],
    videoSrc: '/media/satya-skull.mp4',
    repoUrl: 'https://github.com/aviraL27/SatyaPramaan',
    liveUrl: 'https://digisecure-frontend.netlify.app/',
    domainLabel: 'digisecure-frontend.netlify.app',
  },
  {
    index: '#4',
    tag: '#4 LOCAL VECTOR ENGINE',
    name: 'ReadEasy',
    tagline: 'Restyle PDFs locally while preserving vector sharpness.',
    description:
      'Zero-upload client-side PDF restyling workspace that transforms dense documents into readable dark/editorial typography themes completely offline in the browser with vector precision.',
    metrics: ['100% local execution', 'Vector sharpness', 'Zero data leakage'],
    stack: ['TypeScript', 'React', 'PDF.js', 'Tailwind CSS'],
    videoSrc: '/media/readeasy-thermal.mp4',
    repoUrl: 'https://github.com/aviraL27/ReadEasy',
    liveUrl: 'https://edit-pdf-xi.vercel.app',
    domainLabel: 'edit-pdf-xi.vercel.app',
  },
  {
    index: '#5',
    tag: '#5 OPERATIONS COMMAND',
    name: 'FleetTrack',
    tagline: 'Multi-tenant fleet telemetry & dispatch command center.',
    description:
      'Real-time fleet operations platform with live telemetry visualization, OTP-backed recovery, role-scoped tenant isolation, and responsive dispatch workflows built on MERN.',
    metrics: ['Multi-tenant ops', 'OTP verification', 'Live dispatch UI'],
    stack: ['React', 'Express', 'MongoDB', 'Node.js'],
    videoSrc: '/media/fleet-archer.mp4',
    repoUrl: 'https://github.com/aviraL27/FleetTrack',
    liveUrl: 'https://fleettrack202.netlify.app/',
    domainLabel: 'fleettrack202.netlify.app',
  },
  {
    index: '#6',
    tag: '#6 SPATIAL & LEGAL AI',
    name: '3D UPLIN & IssuePilot',
    tagline: 'National Hackathon builds across Spatial 3D & OSS tooling.',
    description:
      'Built 3D UPLIN (Smart India Hackathon geospatial 3D digital twin with Three.js & Spatial AI), NYAYA AI legal semantic search, and IssuePilot for discovering real contributor-ready GitHub issues.',
    metrics: ['National Hackathon wins', 'Spatial 3D twin', 'OSS issue verdicts'],
    stack: ['Python', 'Three.js', 'TypeScript', 'FastAPI', 'Vector DB'],
    videoSrc: '/media/uplin-hand.mp4',
    repoUrl: 'https://github.com/aviraL27/issue-pilot',
    liveUrl: 'https://issue-pilot-zeta.vercel.app',
    domainLabel: 'issue-pilot-zeta.vercel.app',
  },
];

export const ARENA_CARDS: ArenaCard[] = [
  {
    status: 'ACTIVE',
    title: 'Head of Technical Operations — Elevate',
    description:
      'Leading engineering execution, technical architecture reviews, and developer initiatives at Elevate, the Web Development Club of IIIT Nagpur.',
    meta: 'IIIT Nagpur · Aug 2025 – Present',
    url: 'https://github.com/aviraL27',
  },
  {
    status: 'LIVE',
    title: '1900+ DSA & National Hackathon Winner',
    description:
      'Solved 1900+ algorithmic problems across LeetCode (1714 rating), CodeChef (1452 rating), and Codeforces (1004 rating), alongside multiple national-level hackathon wins.',
    meta: 'C++ · Algorithms · Systems Design',
  },
];

export const STACK_QUADRANTS: StackQuadrant[] = [
  {
    category: 'Languages',
    summary:
      'Systems-level performance with C++ and Python paired with strict end-to-end TypeScript across web and API boundaries.',
    items: ['C++', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML / CSS'],
    footerLabel: 'systems.cpp · types.ts',
    iconKey: 'languages',
  },
  {
    category: 'Frontend & Motion',
    summary:
      'Responsive, mobile-first interfaces built with React, Vite, Tailwind CSS, Canvas/WebGL shaders, and inertial scroll.',
    items: ['React.js', 'Vite', 'Tailwind CSS', 'Three.js', 'Zustand', 'Lenis'],
    footerLabel: 'react · vite · canvas',
    iconKey: 'frontend',
  },
  {
    category: 'Backend & Queues',
    summary:
      'Asynchronous event pipelines, SSE streaming proxies, WebSocket broadcasts, and resilient multi-tenant REST APIs.',
    items: ['Node.js', 'Express.js', 'FastAPI', 'BullMQ', 'Socket.io', 'SSE'],
    footerLabel: 'node · bullmq · sse',
    iconKey: 'backend',
  },
  {
    category: 'Data & Infrastructure',
    summary:
      'Time-series hypertables, caching layers, Row-Level Security, containerized deployments, and serverless edge hosting.',
    items: ['PostgreSQL', 'TimescaleDB', 'Redis', 'MongoDB', 'Supabase', 'Docker · Vercel'],
    footerLabel: 'postgres · redis · docker',
    iconKey: 'infra',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Why the alias "apocalypse" alongside Aviral?',
    answer:
      'apocalypse has been my engineering and competitive programming handle across platforms for years — the hashing identity in the header bridges that handle directly with my real-world engineering work as Aviral Joshi.',
  },
  {
    question: 'What kind of engineering problems do you focus on?',
    answer:
      'I gravitate toward multi-tenant backend architecture, AI routing & observability (like my LLM Gateway with SSE fallback and PII redaction), high-throughput time-series ingestion, and clean developer tools.',
  },
  {
    question: 'How is the live GitHub contribution heatmap fetched safely?',
    answer:
      'A Vercel serverless route (/api/github-heatmap) reads GITHUB_TOKEN strictly on the server via environment variables and queries GitHub GraphQL contributionsCollection with edge caching — zero tokens ever touch browser JavaScript.',
  },
  {
    question: 'Are you open to internships, research, or product collaborations?',
    answer:
      'Yes. I am currently pursuing my B.Tech in CSE at IIIT Nagpur and actively open to backend/systems internships, AI infrastructure builds, and ambitious hackathon or open-source collaborations.',
  },
];

export const ARCHIVE_CLIPS: ArchiveClip[] = [
  {
    id: 'clip-01',
    code: 'ARC-01',
    title: 'Gateway Proxy Telemetry',
    subtitle: 'FIREWALL-6506 / PROXY-6510 / NODE-6504 bounding tracker',
    category: 'Systems',
    src: '/media/gateway-coin.mp4',
    aspect: 'square',
  },
  {
    id: 'clip-02',
    code: 'ARC-02',
    title: 'ASCII Cipher Skull',
    subtitle: 'Monospace luminance character field study',
    category: 'ASCII / Dither',
    src: '/media/satya-skull.mp4',
    aspect: 'square',
  },
  {
    id: 'clip-03',
    code: 'ARC-03',
    title: 'Blob Telemetry Section 09',
    subtitle: 'X-ray blue tracking field & spatial envelope',
    category: 'Systems',
    src: '/media/analytiq-blobs.mp4',
    aspect: 'portrait',
  },
  {
    id: 'clip-04',
    code: 'ARC-04',
    title: 'XI. Nothing Is Real',
    subtitle: 'Woodcut engraving & printmaking motion study',
    category: 'Editorial',
    src: '/media/hound-editorial.mp4',
    aspect: 'portrait',
  },
  {
    id: 'clip-05',
    code: 'ARC-05',
    title: 'Celestial Archer HUD',
    subtitle: 'Starfield telemetry overlay & vector trajectory',
    category: 'Editorial',
    src: '/media/fleet-archer.mp4',
    aspect: 'portrait',
  },
  {
    id: 'clip-06',
    code: 'ARC-06',
    title: 'Point-Cloud Hand Study',
    subtitle: 'Volumetric particle silhouette & depth pass',
    category: 'Systems',
    src: '/media/uplin-hand.mp4',
    aspect: 'portrait',
  },
  {
    id: 'clip-07',
    code: 'ARC-07',
    title: 'Crimson Halftone Figure',
    subtitle: 'High-contrast halftone mask & orbiting nodes',
    category: 'ASCII / Dither',
    src: '/media/crimson-mask.mp4',
    aspect: 'square',
  },
  {
    id: 'clip-08',
    code: 'ARC-08',
    title: 'RGB Thermal Dither',
    subtitle: 'Chromatic quantization & CRT scan pass',
    category: 'ASCII / Dither',
    src: '/media/readeasy-thermal.mp4',
    aspect: 'square',
  },
  {
    id: 'clip-09',
    code: 'ARC-09',
    title: 'Nocturne Mosaic Spire',
    subtitle: 'Stained-glass particle refraction loop',
    category: 'Editorial',
    src: '/media/nocturne-castle.mp4',
    aspect: 'square',
  },
];
