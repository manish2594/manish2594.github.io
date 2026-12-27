export interface Project {
  art: 'lab' | 'lens' | 'pay' | 'stock' | 'bill';
  tone: string;
  label: string;
  title: string;
  who: string;
  summary: string;
  points: string[];
  tech: string;
  wide?: boolean;
}

export interface Job {
  years: string;
  role: string;
  org: string;
  note: string;
}

export interface SkillLayer {
  title: string;
  heading?: string;
  text: string;
  tone: string;
  skills: string[];
  extra?: string;
}

export interface Hobby {
  fx: 'swim' | 'scuba' | 'surf' | 'skate' | 'travel';
  name: string;
  note: string;
}

export interface Stat {
  /** A number to count up to, or fixed text when there is nothing to count. */
  value?: number;
  big?: string;
  suffix?: string;
  label: string;
  text: string;
}

export const STATS: Stat[] = [
  { value: 10, suffix: '+', label: 'years', text: 'Building web apps for healthcare, banking, telecom and e-commerce.' },
  { big: 'Angular 2+', label: 'every version', text: 'From Angular 2 to today’s signals, SSR and micro frontends.' },
  { big: 'Node · Python', label: 'on the backend', text: 'Node.js and Express, Python and FastAPI, REST APIs on AWS.' },
  { value: 7, label: 'engineers', text: 'Leading the team today, from technical design to delivery.' },
];

/** The scrolling stack ticker. Each item is tagged with the layer it belongs to. */
export const STACK: { name: string; layer: 'ui' | 'api' | 'ai' | 'data' }[] = [
  { name: 'Angular 2+', layer: 'ui' },
  { name: 'TypeScript', layer: 'ui' },
  { name: 'RxJS', layer: 'ui' },
  { name: 'NgRx', layer: 'ui' },
  { name: 'Signals', layer: 'ui' },
  { name: 'Micro frontends', layer: 'ui' },
  { name: 'Node.js', layer: 'api' },
  { name: 'Express', layer: 'api' },
  { name: 'Python', layer: 'api' },
  { name: 'FastAPI', layer: 'api' },
  { name: 'REST APIs', layer: 'api' },
  { name: 'LangGraph', layer: 'ai' },
  { name: 'RAG', layer: 'ai' },
  { name: 'AI agents', layer: 'ai' },
  { name: 'AWS', layer: 'data' },
  { name: 'MySQL', layer: 'data' },
  { name: 'MongoDB', layer: 'data' },
  { name: 'Jest', layer: 'data' },
];

export const PROJECTS: Project[] = [
  {
    art: 'lab',
    tone: '#1d1548',
    label: 'Rack of laboratory sample tubes',
    title: 'Laboratory ordering module',
    who: 'Eurofins Scientific, through Incedo',
    summary: 'Part of a unified customer portal, covering sample intake, order tracking, reporting and billing.',
    points: [
      'Lead seven developers, from technical design to delivery',
      'Drive the frontend with micro frontends, NgRx and reusable components',
      'Build FastAPI services that analyse repeat orders',
    ],
    tech: 'Angular, NgRx, Micro Frontends, Python, FastAPI, Node.js, AWS',
    wide: true,
  },
  {
    art: 'lens',
    tone: '#0f2448',
    label: 'Lenses in an inventory tray with one lifted out',
    title: 'Healthcare inventory module',
    who: 'Alcon Laboratories',
    summary: 'End-to-end tracking for customer-reported lenses.',
    points: [
      'Led the implanted, return-to-shelf, billing and replacement workflows',
      'Integrated Okta sign-in and contributed to MyAlconStore',
      'Mentored four developers',
    ],
    tech: 'Angular, Node.js, Express.js, AWS, Okta',
  },
  {
    art: 'pay',
    tone: '#241043',
    label: 'Coins moving between two platforms',
    title: 'Cross-border payments',
    who: 'Morgan Stanley, through Accolite Digital',
    summary: 'Banking tools for creating, validating and processing international transfer instructions.',
    points: [
      'Migrated a legacy JSP application to Angular',
      'Worked on remittance and INR-to-USD exchange flows',
      'Built data-heavy transaction screens with AG Grid',
    ],
    tech: 'Angular, AG Grid, FusionCharts, Node.js, MySQL',
  },
  {
    art: 'stock',
    tone: '#10204d',
    label: 'Three-dimensional bars rising like a market chart',
    title: 'AI Stock Research Assistant',
    who: 'Personal product, in development',
    summary:
      'A research tool for Indian listed companies, designed to combine price, news sentiment, fundamentals and risk. An agent plans each step, and one interface covers several LLM providers.',
    points: [],
    tech: 'Angular, FastAPI, LangGraph, ChromaDB, Gemini, Groq',
  },
  {
    art: 'bill',
    tone: '#1d1548',
    label: 'Invoices dropping into a processing unit',
    title: 'AI Finance SaaS',
    who: 'Personal product, architecture stage',
    summary:
      'A finance automation platform built around secure invoice processing. Accountants upload invoices first, with the ledger in a later phase. The domain model and decision records come before code.',
    points: [],
    tech: 'Backend-first, C4 diagrams, decision records',
  },
];

export const JOBS: Job[] = [
  { years: 'Feb 2025 – present', role: 'Technical Lead', org: 'Incedo', note: 'Ordering module for Eurofins Scientific.' },
  { years: 'May 2022 – Nov 2024', role: 'Senior Full Stack Developer', org: 'Alcon Laboratories', note: 'Healthcare inventory and e-commerce.' },
  { years: 'Feb 2021 – May 2022', role: 'Senior Software Engineer', org: 'Accolite Digital', note: 'Banking applications for Morgan Stanley.' },
  { years: 'May 2019 – Feb 2021', role: 'Senior Software Engineer', org: '6d Technologies', note: 'REST APIs for a telecom SMS firewall.' },
  { years: 'Sep 2018 – Apr 2019', role: 'Application Developer', org: 'Ideaplunge Solutions', note: 'Data and charts for an analytics platform.' },
  { years: 'Nov 2016 – Aug 2018', role: 'Software Engineer', org: 'Appface Technologies', note: 'Real-estate and farmer e-commerce apps.' },
];

export const LAYERS: SkillLayer[] = [
  {
    heading: 'Skills, layer by layer',
    title: 'Interface',
    tone: '#c9b8ff',
    text: 'Where I’m strongest. I’ve worked with Angular from version 2 to 22 and lead a portal built with micro frontends.',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'NgRx', 'Signals', 'SSR', 'Hydration', 'Module Federation', 'Angular Material', 'PrimeNG', 'Storybook', 'AG Grid', 'Highcharts', 'HTML', 'CSS', 'SCSS'],
  },
  {
    title: 'Services',
    tone: '#a9cbff',
    text: 'REST APIs and backend services, from a telecom SMS firewall to order analytics.',
    skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'Okta'],
  },
  {
    title: 'Intelligence',
    tone: '#efc4ff',
    text: 'What I’m building with now, in my own AI products.',
    skills: ['LLMs', 'LangChain', 'LangGraph', 'RAG', 'AI agents', 'Tool calling', 'Prompt engineering', 'ChromaDB', 'Gemini', 'Groq'],
  },
  {
    title: 'Data and delivery',
    tone: '#a9b8ff',
    text: 'The foundation: where data lives, and how work is tested, reviewed and shipped.',
    skills: ['MySQL', 'MongoDB', 'AWS', 'Jest', 'Jasmine', 'Karma', 'Git', 'Bitbucket', 'Jira', 'Code reviews', 'Mentoring', 'Cursor AI', 'GitHub Copilot'],
    extra: 'Learning now: Docker, Jenkins and CI/CD.',
  },
];

export const HOBBIES: Hobby[] = [
  { fx: 'swim', name: 'Swimming', note: 'Learned in 2026' },
  { fx: 'scuba', name: 'Scuba diving', note: 'Ticked off in 2026' },
  { fx: 'surf', name: 'Surfing', note: 'Gave it a try' },
  { fx: 'skate', name: 'Inline skating', note: 'Still improving' },
  { fx: 'travel', name: 'Solo travel', note: 'One month, from Kolkata to Varkala' },
];

export const EMAIL = 'k.manish2501@gmail.com';

export const RESUME = 'Manish_Kumar_Resume.pdf';

export const PROFILES = [
  { label: 'LinkedIn', handle: 'in/manish2594', href: 'https://www.linkedin.com/in/manish2594' },
  { label: 'GitHub', handle: 'manish2594', href: 'https://github.com/manish2594' },
];
