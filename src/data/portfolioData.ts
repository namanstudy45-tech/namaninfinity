export interface SkillItem {
  id: string;
  title: string;
  category: 'ai' | 'strategy' | 'engineering';
  categoryLabel: string;
  summary: string;
  highlights: string[];
}

export interface AchievementItem {
  index: string;
  year: string;
  title: string;
  context: string;
  impact: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  featured?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  summary: string;
  architecturePoints: string[];
  role: string;
  status: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  accentTone: string;
  note: string;
  photoUrl?: string;
}

export const PROFILE = {
  handle: '@naman.infinity',
  instagramUrl: 'https://instagram.com/naman.infinity',
  xHandle: '@Namanyou345',
  xUrl: 'https://x.com/Namanyou345',
  email: 'namanstudy45@gmail.com',
  name: 'Naman Sharma',
  headline: 'Welcome to the world of Naman Infinity',
  location: 'Pratapgarh, Uttar Pradesh, India',
  roleLine: 'AI Systems Builder · Product Strategist · Founder of KLYVEN',
  mission:
    'Making everyday life easier through practical technology—designing calm, human-centered AI systems and leading products at KLYVEN.',
  bio:
    'Focused on building AI-native software, I turn ambitious ideas into grounded, useful tools people actually enjoy using every day.',
  avatarUrl: './assets/aistudio/WhatsApp_Image_2026-12-11_at_21.30.11_31bc1f9a.jpeg',
  klyvenEmblemUrl: './src/assets/images/klyven_emblem_1797001589215.jpg',
  klyvenHandle: '@klyvenofficial',
  klyvenUrl: 'https://klyven.qzz.io',
};

export const SKILLS: SkillItem[] = [
  {
    id: 'ai-systems',
    title: 'AI Systems & Adaptive Workflows',
    category: 'ai',
    categoryLabel: 'AI Systems & Research',
    summary:
      'Designing human-in-the-loop AI assistants and context-aware interfaces that reduce friction instead of adding complexity.',
    highlights: [
      'Context-aware assistant orchestration',
      'Prompt architecture & structured reasoning flows',
      'Adaptive desktop & classroom knowledge pipelines',
    ],
  },
  {
    id: 'research-tools',
    title: 'Open Research & Developer Tooling',
    category: 'ai',
    categoryLabel: 'AI Systems & Research',
    summary:
      'Building lightweight open-source frameworks and developer utilities that bridge experimental AI research with everyday software.',
    highlights: [
      'MIT-licensed modular utilities',
      'Clean API design & developer ergonomics',
      'Rapid prototyping from research to live web tools',
    ],
  },
  {
    id: 'product-strategy',
    title: '0-to-1 Product Strategy',
    category: 'strategy',
    categoryLabel: 'Product & Leadership',
    summary:
      'Shaping raw concepts into clear product roadmaps—balancing user empathy, technical feasibility, and distinct brand identity.',
    highlights: [
      'Problem framing & user workflow mapping',
      'Product positioning for KLYVEN ecosystem',
      'Iterative shipping with focused scope',
    ],
  },
  {
    id: 'startup-leadership',
    title: 'Startup & Cross-Functional Leadership',
    category: 'strategy',
    categoryLabel: 'Product & Leadership',
    summary:
      'Co-founding KLYVEN and rallying a multidisciplinary team across engineering, marketing, advisory, and public speaking.',
    highlights: [
      'Team alignment & collaborative culture',
      'Coordinating product, design & outreach',
      'Community-first open ecosystem building',
    ],
  },
  {
    id: 'os-interface',
    title: 'Operating System & Interface Architecture',
    category: 'engineering',
    categoryLabel: 'Systems & Design Craft',
    summary:
      'Reimagining how desktop environments feel—translucent spatial layers, calm typography, and assistants woven into the OS.',
    highlights: [
      'Spatial glassmorphic UI systems',
      'Workflow-driven desktop ergonomics',
      'Interactive web & full-stack execution',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01.',
    year: '2026',
    title: 'Founded KLYVEN & Led Pikoo OS Development',
    context: 'Founder & Lead Product Architect',
    impact:
      'Established KLYVEN with co-founder Ayush Mishra and spearheaded the vision and architecture of Pikoo OS, a personalized AI-integrated desktop operating system.',
  },
  {
    index: '02.',
    year: '2026',
    title: 'Shipped ClassSync & Klyven Open Tools',
    context: 'EdTech & Open Source',
    impact:
      'Built ClassSync to transform classroom sessions into structured study resources and launched MIT-licensed open research tools for builders.',
  },
  {
    index: '03.',
    year: '2026',
    title: 'Organized & Led the Core KLYVEN Team',
    context: 'Team & Ecosystem Building',
    impact:
      'Brought together dedicated builders across co-founding strategy, marketing leadership, advisory, and speaking to move KLYVEN forward together.',
  },
  {
    index: '04.',
    year: '2026',
    title: 'Launched Live KLYVEN Platform',
    context: 'klyven.qzz.io',
    impact:
      'Designed, shipped, and published the official KLYVEN web presence showcasing the company ecosystem and ongoing research initiatives.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pikoo-os',
    name: 'Pikoo OS',
    tagline: 'Personalized AI-Integrated Desktop Operating System',
    category: 'Flagship Initiative',
    featured: true,
    imageUrl: './src/assets/images/pikoo_os_preview_1797001588951.jpg',
    imageAlt: 'Pikoo OS translucent desktop workspace concept interface',
    summary:
      'A calm, adaptive desktop operating system built under KLYVEN that learns from your daily workflow, shapes its interface around your focus, and keeps an intelligent assistant seamlessly within reach.',
    architecturePoints: [
      'Workflow-aware surface adaptation that surfaces relevant tools as your context shifts',
      'Built-in intelligent assistant woven directly into files, tasks, and daily routines',
      'Warm translucent glass workspace aesthetic engineered for long, distraction-free sessions',
    ],
    role: 'Creator, Product Strategy & Architecture Lead',
    status: 'Active Flagship Development',
  },
  {
    id: 'classsync',
    name: 'ClassSync',
    tagline: 'AI Teaching & Learning Companion for Schools',
    category: 'Education Technology',
    imageUrl: './src/assets/images/classsync_preview_1797001590901.jpg',
    imageAlt: 'ClassSync structured study notes and visual classroom hub',
    summary:
      'An AI-powered classroom companion that captures live teaching sessions and converts them into clear, structured study guides, visual diagrams, and actionable homework tasks.',
    architecturePoints: [
      'Session-to-notes synthesis turning lectures into clean, reviewable study modules',
      'Visual concept breakdowns designed for quick student comprehension',
      'Automated homework & follow-up task organization for teachers and learners',
    ],
    role: 'Product Design & AI Workflow Lead',
    status: 'Shipped Initiative',
  },
  {
    id: 'klyven-open-tools',
    name: 'Klyven Open Tools & Research',
    tagline: 'MIT-Licensed Developer Frameworks & Practical AI Utilities',
    category: 'Open Source & Research',
    summary:
      'A growing suite of open-source developer tools and experimental research modules designed to make practical AI integration accessible to independent builders.',
    architecturePoints: [
      'Open MIT-licensed building blocks shared with the developer community',
      'Lightweight utilities focused on speed, readability, and real-world deployment',
      'Research experiments feeding directly into KLYVEN flagship products',
    ],
    role: 'Initiator & Open Ecosystem Maintainer',
    status: 'Ongoing Open Releases',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'ayush-mishra',
    name: 'Ayush Mishra',
    role: 'Co-Founder',
    initials: 'AM',
    accentTone: 'from-amber-400/20 to-slate-800/80 text-amber-200 border-amber-300/30',
    note: 'Co-building KLYVEN from day one—turning late-night architecture ideas into real, living products side by side.',
  },
  {
    id: 'vinayak-pandey',
    name: 'Vinayak Pandey',
    role: 'Marketing Leader',
    initials: 'VP',
    accentTone: 'from-sky-400/20 to-slate-800/80 text-sky-200 border-sky-300/30',
    note: 'Shaping how the world discovers KLYVEN and making sure our technology connects warmly with real people.',
  },
  {
    id: 'kritarth',
    name: 'Kritarth',
    role: 'Advisor',
    initials: 'KR',
    accentTone: 'from-indigo-400/20 to-slate-800/80 text-indigo-200 border-indigo-300/30',
    note: 'Providing steady perspective, sharp feedback, and thoughtful guidance whenever big product decisions matter.',
  },
  {
    id: 'anshik-mishra',
    name: 'Anshik Mishra',
    role: 'Speaker',
    initials: 'AN',
    accentTone: 'from-amber-300/20 to-indigo-900/70 text-amber-100 border-amber-300/30',
    note: 'Bringing KLYVEN’s story to rooms and stages with energy, clarity, and genuine passion for what we build.',
  },
];

export const ASK_NAMAN_SUGGESTIONS = [
  'Where are you from?',
  'What is Pikoo OS?',
  'Tell me about KLYVEN',
  'What are your top skills?',
  'Who is on the KLYVEN team?',
];
