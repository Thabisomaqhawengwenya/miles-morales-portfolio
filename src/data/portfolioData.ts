export interface DimensionTheme {
  code: string;
  accent: string;
  secondary: string;
  accentText: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  image: string;
  technologies: string[];
  category: 'Business' | 'Personal' | 'Gift' | 'Education';
  status: 'live' | 'wip';
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  year: string;
  dimensionTheme?: DimensionTheme;
}

export interface UtilityRepo {
  id: string;
  title: string;
  description: string;
  stack: string[];
  category: string;
  liveUrl?: string;
  githubUrl: string;
}

export interface SkillGroup {
  category: 'Frontend' | 'Backend & Data' | 'Design & Motion' | 'Tools';
  items: { name: string; tag: string }[];
}

export interface JourneyEntry {
  id: string;
  type: 'work' | 'education' | 'project';
  title: string;
  organization: string;
  location: string;
  dates: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  url?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
  featured: boolean;
}

export interface ReferencePerson {
  index: string;
  name: string;
  role: string;
  organization: string;
  email: string;
  phone: string;
}

export const profile = {
  name: 'Maqhawe T Ngwenya',
  shortName: 'Maqhawe Ngwenya',
  handle: '@maqhawetngwenya',
  githubUsername: 'Thabisomaqhawengwenya',
  githubUrl: 'https://github.com/Thabisomaqhawengwenya',
  linkedinUrl: 'https://www.linkedin.com/in/maqhawe-ngwenya/',
  email: 'thabisomaqhawengwenya@gmail.com',
  phone: '+263 787755074',
  phoneHref: 'tel:+263787755074',
  location: 'Bulawayo, Zimbabwe',
  dimensionCode: 'EARTH-263',
  role: 'Full-Stack & Front-End Software Developer',
  headlineTag:
    'Building modern, useful, and engaging web software with sharp UI craft from Zimbabwe to the world.',
  quote: 'CLEAN INTERFACES, REAL USERS, ZERO SHORTCUTS.',
  cvUrl: '/Maqhawe-Ngwenya-CV.pdf',
  portraitImage: '/profile.jpg',
  logoDark: '/images/p.logo.dark.png',
  logoLight: '/images/p.logo.light.png',
  originBio: [
    "I'm Maqhawe T Ngwenya, a Front-End and Junior Software Developer based in Bulawayo, Zimbabwe, with hands-on experience building responsive web interfaces, full-stack applications, and expressive digital products.",
    'Through client builds, personal experiments, and intensive training at Uncommon.org, I combine React, TypeScript, Node.js, PostgreSQL, and kinetic UI choreography. Outside shipping production code, I volunteer mentoring learners in Scratch coding workshops.'
  ],
  fallbackStats: {
    publicRepos: 102,
    commitsLabel: '574+',
    startedYear: '2025',
    location: 'Bulawayo, ZW'
  }
};

export const projects: ProjectItem[] = [
  {
    id: 'air-zimbabwe',
    title: 'Air Zimbabwe',
    shortDesc: 'Digital airline platform with interactive seat maps, boarding passes, and flight tracking.',
    description:
      'Redesigned the official Air Zimbabwe website into a modern digital airline platform featuring interactive seat selection, digital boarding passes, flight tracking, an AI travel concierge, multi-currency conversion, baggage calculators, and destination guides.',
    image: '/images/projects/air-zimbabwe.png',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Motion', 'Web Audio API', 'HTML5 Canvas'],
    category: 'Business',
    status: 'live',
    featured: true,
    liveUrl: 'https://airlines-pink.vercel.app/',
    githubUrl: 'https://github.com/Thabisomaqhawengwenya/Airlines',
    year: '2026',
    dimensionTheme: {
      code: 'EARTH-263',
      accent: '#E11428',
      secondary: '#FFD60A',
      accentText: '#FFFFFF'
    }
  },
  {
    id: 'arcane',
    title: 'Arcane Interactive',
    shortDesc: 'Cinematic interactive web storytelling with GSAP polygon morphing and scene choreography.',
    description:
      'Cinematic Arcane interactive web experience featuring GSAP polygon morphing, timed hero transitions, auto-advancing scenes, and high-impact visual storytelling tuned for responsive frame rates.',
    image: '/images/projects/arcane.png',
    technologies: ['React', 'Node.js', 'Tailwind CSS', 'GSAP', 'FFMPEG'],
    category: 'Personal',
    status: 'live',
    featured: true,
    liveUrl: 'https://arcane-murex-five.vercel.app/',
    githubUrl: 'https://github.com/Thabisomaqhawengwenya/arcane.git',
    year: '2026',
    dimensionTheme: {
      code: 'EARTH-ARC',
      accent: '#00D4FF',
      secondary: '#FF2E93',
      accentText: '#07070A'
    }
  },
  {
    id: 'codefam',
    title: 'CodeFam',
    shortDesc: 'Developer community platform connecting programmers and collaborative learning.',
    description:
      'CodeFam is a developer community built to connect programmers, encourage collaboration, and support continuous learning in software development.',
    image: '/images/projects/codefam.png',
    technologies: ['React', 'PHP', 'Vite'],
    category: 'Business',
    status: 'live',
    featured: true,
    liveUrl: 'https://codefam.dev/',
    githubUrl: 'https://github.com/codefam-dev',
    year: '2026',
    dimensionTheme: {
      code: 'EARTH-DEV',
      accent: '#FF6B1A',
      secondary: '#00E5FF',
      accentText: '#07070A'
    }
  },
  {
    id: 'island-child',
    title: 'Island Child Apparel',
    shortDesc: 'Full-stack e-commerce storefront, catalogue, cart, and REST API backend.',
    description:
      'A complete e-commerce solution built from the ground up for a minimalist clothing brand. Features a curated catalog, responsive storefront, shopping cart, and a Node.js/Express REST API backed by Prisma and PostgreSQL.',
    image: '/images/projects/island-child.webp',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Styled Components'],
    category: 'Business',
    status: 'live',
    featured: true,
    liveUrl: 'https://islandchildapparela.vercel.app/',
    githubUrl: 'https://github.com/Thabisomaqhawengwenya',
    year: '2026',
    dimensionTheme: {
      code: 'EARTH-ICA',
      accent: '#E11428',
      secondary: '#F6F4EE',
      accentText: '#FFFFFF'
    }
  },
  {
    id: 'toyota-zw',
    title: 'Toyota Zimbabwe',
    shortDesc: 'Responsive automotive platform rebuild featuring vehicle listings and model pages.',
    description:
      'A collaborative rebuild of the Toyota Zimbabwe web presence featuring vehicle listings, model pages, service sections, and a responsive, brand-aligned layout across all device sizes.',
    image: '/images/projects/toyota-zw.webp',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Styled Components', 'Git'],
    category: 'Business',
    status: 'live',
    featured: true,
    liveUrl: 'https://toyota-zw.vercel.app/',
    githubUrl: 'https://github.com/Thabisomaqhawengwenya/Toyota-zw.git',
    year: '2026',
    dimensionTheme: {
      code: 'EARTH-TYT',
      accent: '#FF2A3B',
      secondary: '#38BDF8',
      accentText: '#FFFFFF'
    }
  },
  {
    id: 'elohims-legacy',
    title: "Elohim's Legacy",
    shortDesc: 'Minimalist clothing storefront built around an intentional wardrobe rotation.',
    description:
      'A minimalist clothing e-commerce website designed for an intentional wardrobe. Features a curated rotation of essential wear, smooth navigation, shop filters, and editorial layout pacing.',
    image: '/images/projects/elohims-legacy.webp',
    technologies: ['React.js', 'Vite', 'Styled Components'],
    category: 'Personal',
    status: 'live',
    featured: true,
    liveUrl: 'https://el-topaz.vercel.app/',
    githubUrl: 'https://github.com/Thabisomaqhawengwenya/el.git',
    year: '2026',
    dimensionTheme: {
      code: 'EARTH-ELO',
      accent: '#F2B705',
      secondary: '#14B8A6',
      accentText: '#07070A'
    }
  },
  {
    id: 'agrosmart',
    title: 'AgroSmart',
    shortDesc: 'Agricultural web application helping farmers manage crop cycles and direct sales.',
    description:
      'Agrosmart is an agricultural web app suited to help farmers in their day-to-day workflow when raising crops and selling produce directly to buyers.',
    image: '/images/projects/agrosmart.png',
    technologies: ['React', 'Vite', 'Styled Components'],
    category: 'Business',
    status: 'live',
    featured: false,
    liveUrl: 'https://agrosmart-one.vercel.app/',
    year: '2026'
  },
  {
    id: 'tnfootwear',
    title: 'TNFootwear',
    shortDesc: 'Footwear e-commerce storefront with clean product browsing and responsive cards.',
    description:
      'A dedicated e-commerce storefront crafted for browsing and purchasing footwear collections with clean visual hierarchy and mobile-first ergonomics.',
    image: '/images/projects/tnfootwear.webp',
    technologies: ['React.js', 'Vite', 'Styled Components'],
    category: 'Business',
    status: 'live',
    featured: false,
    liveUrl: 'https://tnfootwear.vercel.app',
    year: '2026'
  },
  {
    id: 'portfolio-v1',
    title: 'Neo-Brutalist Portfolio',
    shortDesc: 'Switchable-accent portfolio featuring a 3D book page-flip and particle portrait.',
    description:
      'Earlier developer portfolio combining neo-brutalist card geometry, interactive particle portrait canvas, Firebase live sync, and smooth Lenis scroll choreography.',
    image: '/images/projects/portfolio-v1.png',
    technologies: ['React', 'TypeScript', 'Styled Components', 'Framer Motion', 'Vite', 'Lenis'],
    category: 'Personal',
    status: 'live',
    featured: false,
    liveUrl: 'https://maqhawe.vercel.app',
    githubUrl: 'https://github.com/Thabisomaqhawengwenya',
    year: '2026'
  },
  {
    id: 'emganwini-sda',
    title: 'Emganwini Main SDA',
    shortDesc: 'Community-facing church platform with clear navigation and welcoming structure.',
    description:
      'Gift website project created to give Emganwini Main SDA church a welcoming digital presence with simple navigation, clear event structure, and accessible community layout.',
    image: '/images/projects/emganwini.webp',
    technologies: ['React', 'CSS', 'Responsive Design'],
    category: 'Gift',
    status: 'live',
    featured: false,
    liveUrl: 'https://emg-main.vercel.app/',
    year: '2026'
  },
  {
    id: 'mehluli-portfolio',
    title: "Mehluli's Portfolio",
    shortDesc: 'Creative portfolio built to showcase visual design craft and personal brand.',
    description:
      'A bespoke gift portfolio built around creative direction and visual design storytelling with smooth transitions and focused project framing.',
    image: '/images/projects/mehluli.png',
    technologies: ['React.js', 'Vite', 'Styled Components'],
    category: 'Gift',
    status: 'live',
    featured: false,
    liveUrl: 'https://mehluli.vercel.app/',
    year: '2026'
  },
  {
    id: 'student-register',
    title: 'Student Register',
    shortDesc: 'Practical student registration tool with clean data entry and instant filtering.',
    description:
      'Student Register is a student-focused tool built to present and manage registration information clearly through a practical, easy-to-use interface.',
    image: '/images/projects/student-register.webp',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Gift',
    status: 'live',
    featured: false,
    liveUrl: 'https://thabisomaqhawengwenya-netizen.github.io/students_register/',
    githubUrl: 'https://github.com/thabisomaqhawengwenya-netizen/students_register.git',
    year: '2025'
  },
  {
    id: 'tutorme',
    title: 'tutorMe Concept',
    shortDesc: 'Figma-built education platform concept connecting learners with tutoring support.',
    description:
      'tutorMe is a Figma-built education platform concept focused on helping learners discover tutoring support through an approachable, clear interface.',
    image: '/images/projects/tutorme.webp',
    technologies: ['Figma', 'UI Design', 'Education'],
    category: 'Education',
    status: 'live',
    featured: false,
    liveUrl: 'https://static-real-57469152.figma.site',
    year: '2025'
  },
  {
    id: 'brainwave-io',
    title: 'Brainwave.io',
    shortDesc: 'Bold hero marketing site engineered with structured service sections.',
    description:
      'Brainwave.io is a clean marketing website built around a bold hero section, simple navigation, and a business-focused layout guiding visitors toward action.',
    image: '/images/projects/brainwave.webp',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Personal',
    status: 'live',
    featured: false,
    liveUrl: 'https://brainwave-io-six.vercel.app/',
    githubUrl: 'https://github.com/thabisomaqhawengwenya-netizen/brainwave.io.git',
    year: '2025'
  },
  {
    id: 'shark-web',
    title: 'Shark.web',
    shortDesc: 'Marine-themed editorial site featuring immersive ocean imagery and crisp layout.',
    description:
      'Shark.web is a visually immersive website built around marine conservation content, strong hero imagery, and clean visual storytelling.',
    image: '/images/projects/shark-web.webp',
    technologies: ['React', 'Vite', 'Tailwind CSS'],
    category: 'Personal',
    status: 'live',
    featured: false,
    liveUrl: 'https://sharks-web.vercel.app/',
    githubUrl: 'https://github.com/thabisomaqhawengwenya-netizen/sharks.web.git',
    year: '2025'
  },
  {
    id: 'weather-app',
    title: 'Weather Dashboard',
    shortDesc: 'City forecast web app powered by live weather API data and clean readout cards.',
    description:
      'Weather dashboard project built to help users search cities quickly, inspect forecast details, and read atmospheric metrics with clarity.',
    image: '/images/projects/weatherapp.webp',
    technologies: ['JavaScript', 'REST API', 'CSS3'],
    category: 'Personal',
    status: 'live',
    featured: false,
    liveUrl: 'https://thabisomaqhawengwenya-netizen.github.io/Weather-Dashboard-App-/',
    githubUrl: 'https://github.com/thabisomaqhawengwenya-netizen/Weather-Dashboard-App-.git',
    year: '2025'
  },
  {
    id: 'first-website',
    title: 'Origin Web Build',
    shortDesc: 'Foundational landing page exploring semantic HTML, layout structure, and JS.',
    description:
      'Early web engineering project exploring a classic landing-page layout, semantic markup, menu structure, and interactive DOM scripting.',
    image: '/images/projects/firstwebsite.webp',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Personal',
    status: 'live',
    featured: false,
    liveUrl: 'https://myfirstwebsite-five-theta.vercel.app/',
    githubUrl: 'https://github.com/thabisomaqhawengwenya-netizen/myfirstwebsite.git',
    year: '2025'
  }
];

export const utilityRepos: UtilityRepo[] = [
  {
    id: 'bandile-portfolio',
    title: "Bandile's Portfolio",
    description: 'Digital marketing portfolio translating a PDF deck into a structured responsive React site.',
    stack: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS'],
    category: 'Gift Build',
    liveUrl: 'https://bandile-lemon.vercel.app/',
    githubUrl: 'https://github.com/Thabisomaqhawengwenya'
  },
  {
    id: 'age-calculator',
    title: 'Age Calculator',
    description: 'Clean date-arithmetic utility calculating exact years, months, and days with input validation.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    category: 'Utility',
    githubUrl: 'https://github.com/thabisomaqhawengwenya-netizen/age_calculator.git'
  },
  {
    id: 'python-calculator',
    title: 'CLI Calculator',
    description: 'Lightweight Python calculation engine focused on direct terminal speed and clean math operations.',
    stack: ['Python', 'CLI'],
    category: 'Utility',
    githubUrl: 'https://github.com/thabisomaqhawengwenya-netizen/calculator.git'
  },
  {
    id: 'popup-notifier',
    title: 'Pop-Up Notification',
    description: 'Python desktop notification trigger utility built for fast user alerts and scheduled feedback.',
    stack: ['Python', 'Desktop Utility'],
    category: 'Utility',
    githubUrl: 'https://github.com/thabisomaqhawengwenya-netizen/project_4-website.git'
  }
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', tag: 'UI Library' },
      { name: 'TypeScript', tag: 'Type Safety' },
      { name: 'JavaScript', tag: 'ES2024' },
      { name: 'Next.js', tag: 'Full-Stack' },
      { name: 'Tailwind CSS', tag: 'Utility CSS' },
      { name: 'HTML5', tag: 'Semantic' },
      { name: 'CSS3', tag: 'Grid & Subgrid' },
      { name: 'Styled Components', tag: 'CSS-in-JS' },
      { name: 'Vite', tag: 'Bundler' },
      { name: 'Flutter', tag: 'Cross-Platform' }
    ]
  },
  {
    category: 'Backend & Data',
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express', tag: 'API Server' },
      { name: 'Python', tag: 'Scripting' },
      { name: 'PostgreSQL', tag: 'Relational DB' },
      { name: 'Prisma', tag: 'ORM' },
      { name: 'REST APIs', tag: 'Architecture' },
      { name: 'GraphQL', tag: 'Query Layer' },
      { name: 'Firebase', tag: 'Cloud BaaS' },
      { name: 'Supabase', tag: 'Postgres BaaS' },
      { name: 'MongoDB', tag: 'NoSQL' },
      { name: 'MySQL', tag: 'SQL' }
    ]
  },
  {
    category: 'Design & Motion',
    items: [
      { name: 'Figma', tag: 'UI Systems' },
      { name: 'Three.js', tag: 'WebGL 3D' },
      { name: 'GSAP', tag: 'Scroll Motion' },
      { name: 'UI/UX', tag: 'Craft' },
      { name: 'Responsive', tag: 'Multi-Viewport' }
    ]
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'Workbench' },
      { name: 'AWS', tag: 'Cloud Infra' }
    ]
  }
];

export const journey: JourneyEntry[] = [
  {
    id: 'scratch-instructor',
    type: 'work',
    title: 'Scratch Coding Instructor (Volunteer)',
    organization: 'Uncommon.org',
    location: 'Zimbabwe',
    dates: 'Feb 2026 - Nov 2026',
    summary:
      'Facilitating hands-on coding workshops and guiding learners through foundational programming concepts using Scratch.',
    highlights: [
      'Facilitated practical programming workshops for learners using Scratch',
      'Guided students from initial concepts to playable interactive programs',
      'Collaborated with fellow instructors to nurture creative problem-solving'
    ],
    technologies: ['Scratch', 'Teaching', 'Problem Solving', 'Team Collaboration'],
    url: 'https://uncommon.org'
  },
  {
    id: 'island-child-lead',
    type: 'project',
    title: 'Lead Developer, Island Child Apparel',
    organization: 'Capstone Project',
    location: 'Zimbabwe',
    dates: 'Nov 2025 - Nov 2026',
    summary:
      'Designed and built a full-stack e-commerce platform from data model to storefront UI for a local fashion brand.',
    highlights: [
      'Architected product catalogue, cart state, and checkout flows in React & TypeScript',
      'Implemented REST API endpoints with Node.js and Express',
      'Managed relational schema and migrations using Prisma and PostgreSQL'
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    url: 'https://islandchildapparela.vercel.app/'
  },
  {
    id: 'toyota-zw-dev',
    type: 'project',
    title: 'Developer, Toyota Zimbabwe Website',
    organization: 'Capstone Project',
    location: 'Zimbabwe',
    dates: 'Nov 2025 - Nov 2026',
    summary:
      'Collaborated on a responsive rebuild of the Toyota Zimbabwe web presence focused on polish and cross-device fidelity.',
    highlights: [
      'Translated complex automotive vehicle layouts into reusable React components',
      'Delivered responsive grids verified across mobile, tablet, and desktop',
      'Contributed through structured Git branching and peer code review'
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Git', 'GitHub'],
    url: 'https://toyota-zw.vercel.app/'
  },
  {
    id: 'uncommon-bootcamp',
    type: 'education',
    title: 'Software Development Programme',
    organization: 'Uncommon.org',
    location: 'Zimbabwe',
    dates: 'Nov 2025 - Nov 2026',
    summary:
      'Intensive full-stack software engineering training building real-world web applications end-to-end with Agile workflows.',
    highlights: [
      'Built and deployed full-stack React, TypeScript, and Node.js applications',
      'Practiced Agile/Scrum sprints, pair programming, and code review',
      'Designed UI systems collaboratively in Figma before engineering'
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Prisma', 'Figma'],
    url: 'https://uncommon.org'
  },
  {
    id: 'portfolio-builds',
    type: 'project',
    title: 'Personal Portfolio Systems (v1 - v3)',
    organization: 'Independent Craft',
    location: 'Bulawayo, Zimbabwe',
    dates: 'Feb 2026 - Present',
    summary:
      'Iterative exploration of Neo-Brutalist, Glassmorphic 3D, and Spider-Verse Comic UI engineering.',
    highlights: [
      'Built interactive canvas particle portraits and multi-dimension theme systems',
      'Synchronized Lenis smooth scroll with GSAP ScrollTrigger choreography',
      'Enforced WCAG contrast parity and accessible keyboard navigation'
    ],
    technologies: ['React', 'TypeScript', 'GSAP', 'Lenis', 'Vite']
  }
];

export const certificates: CertificateItem[] = [
  {
    id: 'uncommon-fullstack',
    title: 'Full-Stack Software Development',
    issuer: 'Uncommon.org',
    issueDate: '2025',
    credentialId: 'UNC-FS-2025-084',
    credentialUrl: 'https://uncommon.org',
    skills: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'REST APIs'],
    featured: true
  },
  {
    id: 'meta-frontend',
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta / Coursera',
    issueDate: '2024',
    credentialId: 'COURSERA-META-FE-992',
    credentialUrl: 'https://www.coursera.org',
    skills: ['React', 'JavaScript', 'HTML5 & CSS3', 'UI/UX Design', 'Version Control'],
    featured: true
  },
  {
    id: 'fcc-js-algorithms',
    title: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    issueDate: '2024',
    credentialId: 'FCC-JS-ALGO-4102',
    credentialUrl: 'https://www.freecodecamp.org',
    skills: ['JavaScript ES6+', 'Data Structures', 'Algorithms', 'OOP', 'Functional Programming'],
    featured: true
  },
  {
    id: 'fcc-responsive-web',
    title: 'Responsive Web Design Certification',
    issuer: 'freeCodeCamp',
    issueDate: '2024',
    credentialId: 'FCC-RWD-7819',
    credentialUrl: 'https://www.freecodecamp.org',
    skills: ['Responsive CSS', 'Flexbox', 'CSS Grid', 'Typography', 'Web Accessibility'],
    featured: false
  },
  {
    id: 'node-express-backend',
    title: 'Node.js & Express RESTful API Development',
    issuer: 'Codecademy',
    issueDate: '2024',
    credentialId: 'CAD-NODE-EXP-331',
    credentialUrl: 'https://www.codecademy.com',
    skills: ['Node.js', 'Express', 'JWT Auth', 'REST Architecture', 'Middleware'],
    featured: false
  },
  {
    id: 'git-github-pro',
    title: 'Git & GitHub Team Collaboration Workflow',
    issuer: 'LinkedIn Learning',
    issueDate: '2024',
    credentialId: 'LNK-GIT-PRO-105',
    credentialUrl: 'https://www.linkedin.com/learning',
    skills: ['Git CLI', 'GitHub Actions', 'Code Review', 'Branching Strategy', 'CI/CD'],
    featured: false
  }
];

export const references: ReferencePerson[] = [
  {
    index: '01',
    name: 'Tonderai Kawere',
    role: 'Software Developer Instructor & Hub Lead',
    organization: 'Uncommon.org',
    email: 'tonderia@uncommon.org',
    phone: '+263 78 252 8050'
  },
  {
    index: '02',
    name: 'Gracious Tshabangu',
    role: 'Teacher Training Coordinator',
    organization: 'Uncommon.org',
    email: 'gracious@uncommon.org',
    phone: '+263 71 575 1664'
  },
  {
    index: '03',
    name: 'Daniel Mudimba',
    role: 'Product Designer Instructor',
    organization: 'Uncommon.org',
    email: 'daniel@uncommon.org',
    phone: '+263 77 914 0212'
  }
];
