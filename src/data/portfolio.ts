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

export interface StackQuadrant {
  category: string;
  items: string[];
  iconKey: 'languages' | 'frontend' | 'backend' | 'infra';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  handlePrimary: 'apocalypse',
  handleSecondary: 'aviral',
  name: 'Aviral Joshi',
  role: 'Sophomore · IIIT Nagpur CS · Lucknow',
  bio: "I'm Aviral, studying as a sophomore in Computer Science at IIIT Nagpur. Lucknow is my hometown and where I live — outside of building software, I love playing the guitar, the keyboard, and going to the gym.",
  education: 'IIIT Nagpur · B.Tech CSE',
  email: 'aviral270406@gmail.com',
  githubUsername: 'aviraL27',
  githubUrl: 'https://github.com/aviraL27',
  linkedinUrl: 'https://www.linkedin.com/in/aviral-joshi-a98a67373/',
  discordUrl: 'https://discord.com/users/460646619805646849',
  portfolioUrl: 'https://www.aviraljoshi.me',
  resumeUrl: '/Aviral_Joshi_Resume.pdf',
};

export interface TerminalTab {
  id: 'email' | 'github' | 'linkedin' | 'resume';
  label: string;
  display: string;
  copyValue?: string;
  href: string;
  actionLabel: string;
  external: boolean;
  download?: string;
}

export const TERMINAL_TABS: TerminalTab[] = [
  {
    id: 'email',
    label: 'Email',
    display: 'aviral270406@gmail.com',
    copyValue: 'aviral270406@gmail.com',
    href: 'mailto:aviral270406@gmail.com',
    actionLabel: 'Send email',
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    display: 'github.com/aviraL27',
    copyValue: 'https://github.com/aviraL27',
    href: 'https://github.com/aviraL27',
    actionLabel: 'Open GitHub profile',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    display: 'in/aviral-joshi-a98a67373',
    copyValue: 'https://www.linkedin.com/in/aviral-joshi-a98a67373/',
    href: 'https://www.linkedin.com/in/aviral-joshi-a98a67373/',
    actionLabel: 'Open LinkedIn profile',
    external: true,
  },
  {
    id: 'resume',
    label: 'Resume',
    display: 'Aviral_Joshi_Resume.pdf',
    href: '/Aviral_Joshi_Resume.pdf',
    actionLabel: 'Open resume PDF',
    external: true,
    download: 'Aviral_Joshi_Resume.pdf',
  },
];

export const HERO_FIGURE_VIDEO = '/media/crimson-mask.mp4';

export const SYSTEMS: ProjectSystem[] = [
  {
    index: '#1',
    name: 'TechPulse',
    tagline: 'Campus tech news, daily digests, and curated job boards.',
    description:
      'Gathers 60+ tech news sources into one clean feed every 20 minutes, sends a 1:00 PM daily email digest to 1,200+ readers, and keeps campus jobs and announcements updated.',
    techDescription:
      'Aggregates ~60 RSS feeds and NewsAPI into a deduplicated, ranked feed every 20 minutes via Express & React, with Redis caching, node-cron 1:00 PM Gmail SMTP digests for 1.2K+ subscribers, Google ID token auth, and a JWT admin portal.',
    metrics: ['60+ feeds', '1.2K+ subscribers', '20-min refresh'],
    techMetrics: ['~60 RSS + NewsAPI', '1.2K+ daily digests', 'Redis + JWT admin'],
    stack: ['TypeScript', 'React', 'Express', 'PostgreSQL', 'Redis', 'node-cron'],
    videoSrc: '/media/analytiq-blobs.mp4',
    repoUrl: 'https://github.com/CRISPR-ORG/techpulse',
    domainLabel: 'github.com/CRISPR-ORG/techpulse',
  },
  {
    index: '#2',
    name: 'ReadEasy',
    tagline: 'Clean PDF, DOCX, and PPTX restyling directly inside your browser.',
    description:
      'Restyles dense PDFs, Word docs, and PowerPoint slides into crisp dark or paper themes right inside your browser — nothing is ever uploaded to any external server.',
    techDescription:
      'Zero-server browser restyler using pdf-lib graphics-state injection for vector-sharp selectable PDFs (<4 KB overhead), JSZip OpenXML theme remapping for DOCX/PPTX, and lazy-loaded PDF.js (<300 KB gzip initial bundle).',
    metrics: ['PDF · DOCX · PPTX', '100% in-browser', 'Selectable text'],
    techMetrics: ['<4 KB PDF overhead', '<300 KB gzip bundle', 'Vector-preserving'],
    stack: ['TypeScript', 'React', 'pdf-lib', 'JSZip', 'PDF.js'],
    videoSrc: '/media/readeasy-thermal.mp4',
    repoUrl: 'https://github.com/aviraL27/ReadEasy',
    liveUrl: 'https://edit-pdf-xi.vercel.app',
    domainLabel: 'edit-pdf-xi.vercel.app',
  },
  {
    index: '#3',
    name: 'Kage',
    tagline: 'Self-hosted personal command center agent on Telegram.',
    description:
      'A private Telegram assistant that connects to your emails, calendar, GitHub alerts, and tasks — handles voice notes and images, and sends daily morning and evening briefings.',
    techDescription:
      'Self-hosted Telegram agent over swappable Groq, Gemini, and Ollama adapters exposing 16 FastMCP tools (multi-account Gmail, Calendar, GitHub, SQLite memory), Whisper/edge-tts voice, APScheduler cron briefs, and 44 passing tests (20/20 evals).',
    metrics: ['16 MCP tools', 'Voice & image AI', 'Daily briefs'],
    techMetrics: ['16 FastMCP tools', '44 tests · 20/20 evals', 'Groq / Gemini / Ollama'],
    stack: ['Python', 'FastMCP', 'SQLite', 'APScheduler', 'Groq', 'Telegram Bot API'],
    videoSrc: '/media/gateway-coin.mp4',
    repoUrl: 'https://github.com/aviraL27/kage',
    domainLabel: 'github.com/aviraL27/kage',
  },
  {
    index: '#4',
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
    index: '#5',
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
    category: 'Backend & Systems',
    items: ['Node.js', 'Express.js', 'FastMCP', 'APScheduler', 'Socket.io', 'SSE'],
    iconKey: 'backend',
  },
  {
    category: 'Data & Infrastructure',
    items: ['PostgreSQL', 'SQLite', 'Redis', 'MongoDB', 'Docker', 'Nix · Vercel'],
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
