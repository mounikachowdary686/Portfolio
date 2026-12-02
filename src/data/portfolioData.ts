import {
  CertificationItem,
  EducationItem,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';

export const TYPEWRITER_PHRASES = [
  'Web Developer // Full-Stack',
  'Programmer // C++ & Python',
  'AI & Machine Learning Enthusiast',
  'Building Scalable Solutions',
  'REVA University // CSE (AI&ML)',
];

export const PROFILE = {
  name: 'Mounika Chowdhary K',
  shortMark: 'MK // AI',
  roleTitle: 'B.Tech CSE (AI & ML) Scholar',
  statusText: 'OPEN FOR SUMMER 2026 INTERNSHIPS & HACKATHONS',
  bioHero:
    'Computer Science Engineering undergraduate at REVA University passionate about neural systems, scalable full-stack web applications, and data-driven intelligence. Architecting pragmatic solutions across intelligent software interfaces and machine learning pipelines.',
  email: 'mounikachowdaryk012@gmail.com',
  phone: '+91 76766 05466',
  phoneHref: 'tel:+917676605466',
  githubUrl: 'https://github.com/mounikachowdary686',
  githubHandle: 'github.com/mounikachowdary686',
  linkedinUrl: 'https://linkedin.com/in/mounika-chowdary-k-051343384/',
  linkedinHandle: 'mounika-chowdary-k-051343384',
  location: 'REVA University Campus, Bangalore, India',
  profileImageUrl: '/assets/aistudio/PFpic_d8c7a272.jpeg',
  resumePdfUrl: '/assets/aistudio/Mounika_Chowdary_K_Resume__1__f88fe560.pdf',
};

export const ABOUT_METRICS = [
  {
    id: 'projects',
    value: '8+',
    label: 'Engineered Projects',
    sublabel: 'Production & Prototypes',
    icon: 'terminal' as const,
  },
  {
    id: 'academic',
    value: '93%',
    label: '10+2 Distinction',
    sublabel: 'Academic Excellence',
    icon: 'award' as const,
  },
  {
    id: 'commitment',
    value: '100%',
    label: 'Commitment',
    sublabel: 'Fast Adaptability',
    icon: 'bolt' as const,
  },
  {
    id: 'location',
    value: 'Bangalore',
    label: 'Karnataka, India',
    sublabel: 'Tech Capital Hub',
    icon: 'pin' as const,
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'reva',
    status: 'CURRENTLY PURSUING',
    batch: 'Batch: 2025 – 2029',
    institution: 'REVA University, Bangalore',
    degree: 'Bachelor of Technology (B.Tech) — Computer Science and Engineering',
    specialization: 'Artificial Intelligence & Machine Learning (AI & ML)',
    description:
      'Comprehensive training across core computing foundations: Design & Analysis of Algorithms, Object-Oriented Programming, Discrete Mathematics, Neural Networks, Database Architectures, and Applied Computing. Actively engaged in collegiate hackathon squads and technical symposiums.',
    highlights: [
      'Data Structures',
      'Artificial Intelligence',
      'Deep Learning',
      'Web Systems',
    ],
    tierLabel: 'Undergraduate',
    location: 'Bangalore, Karnataka',
    accent: 'primary',
  },
  {
    id: 'daffodils',
    status: 'COMPLETED WITH HONORS',
    batch: 'Batch: 2023 – 2025',
    institution: 'Daffodils PU College, Raichur',
    degree: 'Senior Secondary 10+2 Science (PCMC Stream)',
    description:
      'Rigorous curriculum emphasizing Physics, Chemistry, Mathematics, and Computer Science. Built an early base in algorithmic logic, structured C++ programming syntax, and computational principles.',
    honorAward: '93% Distinction Award',
    tierLabel: 'Top 5% Tier',
    location: 'Raichur, Karnataka',
    accent: 'secondary',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    label: 'LANGUAGES',
    title: 'Programming',
    description:
      'Fundamental command over systems-level code and high-level scripting paradigms.',
    icon: 'data',
    skills: [
      { name: 'C' },
      { name: 'C++' },
      { name: 'Python 3', highlighted: true },
      { name: 'JavaScript (ES6+)' },
    ],
    footerLabel: 'CORE PARADIGMS',
    footerValue: 'OOP / Data Structures',
  },
  {
    id: 'web',
    label: 'FRONTEND',
    title: 'Web Technologies',
    description:
      'Building dynamic, highly responsive web interfaces with modern styling workflows.',
    icon: 'web',
    skills: [
      { name: 'React.js', highlighted: true },
      { name: 'Tailwind CSS' },
      { name: 'HTML5' },
      { name: 'CSS3 Modern' },
      { name: 'Responsive UX' },
    ],
    footerLabel: 'STATE & ROUTING',
    footerValue: 'Vite / React Router',
  },
  {
    id: 'database',
    label: 'STORAGE & QUERY',
    title: 'Database & BaaS',
    description:
      'Relational data schemas, normalization, query optimizations, and BaaS infrastructure.',
    icon: 'database',
    skills: [
      { name: 'MySQL', highlighted: true },
      { name: 'Supabase', highlighted: true },
      { name: 'SQL Querying' },
      { name: 'CRUD Architecture' },
    ],
    footerLabel: 'SECURITY',
    footerValue: 'Row Level Auth / Policies',
  },
  {
    id: 'tooling',
    label: 'WORKFLOW',
    title: 'Developer Tooling',
    description:
      'Version control, bundlers, CI/CD automated deployments, and development environments.',
    icon: 'tools',
    skills: [
      { name: 'Git' },
      { name: 'GitHub Actions' },
      { name: 'VS Code' },
      { name: 'Vite' },
      { name: 'Vercel Deployments' },
    ],
    footerLabel: 'VERSION CONTROL',
    footerValue: 'Branching & Releases',
  },
  {
    id: 'mindset',
    label: 'CORE COMPETENCIES',
    title: 'Engineering Mindset & Systems',
    description:
      'Problem-solving tenacity under tight hackathon timeframes, coupled with rapid assimilation of unfamiliar documentation and SDKs.',
    icon: 'psychology',
    competencies: [
      { title: 'Full-Stack Lifecycle', subtitle: 'End-to-End' },
      { title: 'Problem Solving', subtitle: 'Analytical Rigor' },
      { title: 'Quick Learning', subtitle: 'Rapid Ramp-up' },
      { title: 'Team Adaptability', subtitle: 'Collaborative Agility' },
    ],
    footerLabel: 'METHODOLOGY',
    footerValue: 'Agile / Hackathon Sprints',
    colSpan: 'md:col-span-2 lg:col-span-2',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'blood-bank',
    path: 'src/apps/blood-bank-core',
    category: 'fullstack',
    categoryLabel: 'Full Stack',
    title: 'Blood Bank Management System',
    description:
      'Full-featured web application engineered for donor registrations, blood group inventory tracking, urgent blood request pipelines, and comprehensive administrative dashboards with live database synchronization.',
    tags: ['React.js', 'JavaScript', 'Supabase', 'SQL', 'Vercel'],
    primaryTag: 'React.js',
    sourceLabel: 'Source Code',
    sourceUrl: 'https://github.com/mounikachowdary686',
    demoLabel: 'Live Instance',
    icon: 'folder',
    architecture: {
      overview:
        'Normalized relational inventory ledger built with React and Supabase Row-Level Security policies for real-time hospital dispatch and donor eligibility tracking.',
      highlights: [
        'Real-time blood group unit availability matrix (A+, A-, B+, B-, O+, O-, AB+, AB-)',
        'Urgent triage request routing with automated donor eligibility timestamp checks',
        'Role-gated admin console for inventory intake, expiry alerts, and dispatch logs',
      ],
      metrics: [
        { label: 'Blood Groups Tracked', value: '8 Types' },
        { label: 'Sync Latency', value: '< 120 ms' },
        { label: 'Schema Tables', value: '6 Normalized' },
      ],
    },
  },
  {
    id: 'ipl-ticketing',
    path: 'src/apps/ipl-ticketing',
    category: 'fullstack',
    categoryLabel: 'Full Stack',
    title: 'IPL Ticket Booking System',
    description:
      'Cricket league ticket booking portal featuring live match schedules, interactive stadium seat tier configurations, price computation algorithms, simulated checkout receipts, and user booking history logs.',
    tags: ['React.js', 'Vite', 'React Router', 'Supabase'],
    primaryTag: 'React.js',
    sourceLabel: 'Source Code',
    sourceUrl: 'https://github.com/mounikachowdary686',
    demoLabel: 'Live Instance',
    icon: 'folder',
    architecture: {
      overview:
        'Client-side stadium seating allocation engine paired with dynamic tier pricing and persistent booking confirmations.',
      highlights: [
        'Interactive stand tier selector (Pavilion, Corporate Box, Lower Bowl, Fan Zone)',
        'Dynamic tax, convenience fee, and multi-seat bundle calculation',
        'Persistent booking receipt generator with QR-style reference codes',
      ],
      metrics: [
        { label: 'Stadium Tiers', value: '4 Zones' },
        { label: 'Route Views', value: '5 Pages' },
        { label: 'Checkout Flow', value: '3 Steps' },
      ],
    },
  },
  {
    id: 'satquery-ai',
    path: 'ml/vision/sat-query-disaster',
    category: 'aiml',
    categoryLabel: 'Flagship AI',
    isFlagship: true,
    title: 'SatQuery AI - Disaster Prediction',
    description:
      'AI-driven disaster intelligence and flood hazard mitigation system utilizing multispectral satellite imagery analysis. Automates early risk scoring and disaster vulnerability heatmaps to assist rapid response teams.',
    tags: ['AI / Machine Learning', 'Satellite Imagery', 'Python', 'ResNet50'],
    primaryTag: 'AI / Machine Learning',
    sourceLabel: 'Model Repository',
    sourceUrl: 'https://github.com/mounikachowdary686',
    demoLabel: 'View Case Study',
    icon: 'satellite',
    architecture: {
      overview:
        'PyTorch spatial inference pipeline combining ResNet50 feature extraction with multispectral NDWI water-index thresholding to classify flood-prone zones.',
      highlights: [
        'Preprocesses Sentinel-2 optical & SAR tiles with normalization transforms',
        'Outputs calibrated zone risk scores (Low, Elevated, Critical Flood Hazard)',
        'Designed for rapid emergency dispatch prioritization during monsoon surges',
      ],
      metrics: [
        { label: 'Validation Accuracy', value: '98.4%' },
        { label: 'Tile Inference', value: '12 ms' },
        { label: 'Training Epochs', value: '150 / 150' },
      ],
    },
  },
  {
    id: 'code-atlas',
    path: 'web/portal/code-atlas',
    category: 'fullstack',
    categoryLabel: 'Developer Utility',
    title: 'CodeAtlas - Programming Cheat Sheets',
    description:
      'Curated quick-reference developer cheat sheet platform delivering syntax lookups, algorithmic patterns, regex guides, and standardized programming conventions with instantaneous client-side keyword search.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Static UX'],
    primaryTag: 'JavaScript',
    sourceLabel: 'Source Code',
    sourceUrl: 'https://github.com/mounikachowdary686',
    demoLabel: 'Documentation Live',
    icon: 'book',
    architecture: {
      overview:
        'Zero-latency searchable syntax index engineered for rapid interview prep and daily engineering lookups across C++, Python, SQL, and Regex.',
      highlights: [
        'Instantaneous client-side fuzzy keyword filtering with zero network overhead',
        'One-click snippet copying for STL containers, Python comprehensions, and SQL joins',
        'Clean keyboard-friendly layout organized by time-complexity and syntax domain',
      ],
      metrics: [
        { label: 'Search Latency', value: '< 5 ms' },
        { label: 'Languages Indexed', value: '5 Stacks' },
        { label: 'Core Patterns', value: '45+ Snippets' },
      ],
    },
  },
  {
    id: 'tasty-bites',
    path: 'src/apps/tasty-bites-hub',
    category: 'fullstack',
    categoryLabel: 'E-Commerce',
    title: 'Tasty Bites',
    description:
      'Responsive food ordering web portal providing categorized culinary menus, real-time cart state management, checkout simulation, and persistent user preference storage backed by a Supabase datastore.',
    tags: ['React.js', 'JavaScript', 'Supabase', 'CSS Modules'],
    primaryTag: 'React.js',
    sourceLabel: 'Source Code',
    sourceUrl: 'https://github.com/mounikachowdary686',
    demoLabel: 'Interactive App',
    icon: 'restaurant',
    architecture: {
      overview:
        'State-driven culinary storefront with dietary category filters, reactive cart drawer calculations, and persistent order history.',
      highlights: [
        'Categorized menu browser with instant veg/non-veg and course filtering',
        'Reactive cart quantity reducer with live subtotal and delivery fee calculation',
        'Supabase-backed order persistence and saved delivery preferences',
      ],
      metrics: [
        { label: 'Menu Categories', value: '6 Courses' },
        { label: 'Cart Updates', value: 'Instant' },
        { label: 'Storage', value: 'Supabase' },
      ],
    },
  },
  {
    id: 'reva-movie-house',
    path: 'web/media/reva-cinema',
    category: 'fullstack',
    categoryLabel: 'Media UX',
    title: 'Reva Movie House',
    description:
      'Cinematic entertainment catalog web application showcasing trending cinema releases, trailers, showtime schedules, and immersive rating widgets with fluid modal transitions and responsive media grids.',
    tags: ['HTML5', 'CSS3', 'JavaScript DOM', 'REST API'],
    primaryTag: 'JavaScript DOM',
    sourceLabel: 'Source Code',
    sourceUrl: 'https://github.com/mounikachowdary686',
    demoLabel: 'Preview Cinema',
    icon: 'movie',
    architecture: {
      overview:
        'Responsive media discovery portal with asynchronous REST catalog queries, genre filtering, and showtime reservation previews.',
      highlights: [
        'Dynamic DOM rendering pipeline for trending releases and audience ratings',
        'Interactive showtime slot picker by screen format (IMAX, 4DX, Standard)',
        'Responsive card layout optimized across mobile and desktop viewports',
      ],
      metrics: [
        { label: 'Screen Formats', value: '3 Formats' },
        { label: 'Daily Slots', value: '12 Showtimes' },
        { label: 'Data Source', value: 'REST API' },
      ],
    },
  },
  {
    id: 'digital-wallet',
    path: 'fintech/core/digital-wallet',
    category: 'fullstack',
    categoryLabel: 'Fintech Prototype',
    title: 'My Digital Wallet',
    description:
      'Virtual financial wallet simulator managing dynamic account credits, debit transactions, categorical expense tracking, and persistent ledger logs with defensive double-entry bookkeeping checks.',
    tags: ['React.js', 'JavaScript', 'SQL Database', 'Local Storage'],
    primaryTag: 'React.js',
    sourceLabel: 'Source Code',
    sourceUrl: 'https://github.com/mounikachowdary686',
    demoLabel: 'Open Dashboard',
    icon: 'wallet',
    architecture: {
      overview:
        'Defensive ledger simulator enforcing non-negative balance invariants, atomic credit/debit operations, and category breakdown analytics.',
      highlights: [
        'Strict overdraft prevention and transaction amount validation before commit',
        'Real-time categorical spending summary across Food, Transit, Utilities, and Savings',
        'Persistent transaction audit log with immutable timestamp entries',
      ],
      metrics: [
        { label: 'Validation', value: 'Double-Entry' },
        { label: 'Categories', value: '5 Buckets' },
        { label: 'Persistence', value: 'SQL / Local' },
      ],
    },
  },
  {
    id: 'arduino-fire',
    path: 'hardware/iot/arduino-fire-suppression',
    category: 'systems',
    categoryLabel: 'IoT Hardware',
    title: 'Arduino Fire Detection & Sprinkler',
    description:
      'Embedded hardware security system combining flame sensor optical input with an Arduino Uno micro-controller to drive an automated 5V relay water pump sprinkler mechanism upon verified infrared ignition spikes.',
    tags: ['Arduino Uno', 'Embedded C/C++', 'Flame Sensor', 'Relay & Water Pump'],
    primaryTag: 'Arduino Uno',
    sourceLabel: 'Circuit Schematics',
    sourceUrl: 'https://github.com/mounikachowdary686',
    demoLabel: 'Hardware Demo',
    icon: 'memory',
    architecture: {
      overview:
        'Low-latency microcontroller safety loop sampling IR flame sensor analog voltages (760–1100 nm) and actuating an opto-isolated 5V relay pump.',
      highlights: [
        'Continuous analog polling on Pin A0 with noise-debounced ignition threshold',
        'Active-low 5V relay driver switching submersible DC water pump in < 50 ms',
        'Visual & audible buzzer alert state paired with automatic shutoff cooldown',
      ],
      metrics: [
        { label: 'Trigger Latency', value: '< 50 ms' },
        { label: 'IR Spectrum', value: '760–1100 nm' },
        { label: 'Relay Rail', value: '5V DC' },
      ],
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel',
    issuerTag: 'NPTEL / IIT CERTIFICATION',
    title: 'Programming, Data Structures and Algorithms Using Python',
    description:
      'Certified by the National Programme on Technology Enhanced Learning (NPTEL), covering algorithmic complexity, graph traversal, and recursive data structures.',
    organization: 'Ministry of Education',
    status: 'Verified',
    icon: 'verified',
    verifiedSkills: [
      'Asymptotic Complexity',
      'Trees & Graph Traversal',
      'Dynamic Programming',
      'Sorting & Searching',
    ],
    details:
      'Completed proctored national examination conducted by IIT faculty under NPTEL, demonstrating mastery of Pythonic data structures, backtracking, and efficiency analysis.',
  },
  {
    id: 'ibm',
    issuerTag: 'IBM SKILLSBUILD',
    title: 'Python Application & Analytics',
    description:
      'Official industry technical certification verifying Python programming competency, file system pipelines, exception paradigms, and computational problem solving.',
    organization: 'IBM Global Credential',
    status: 'Credentialed',
    icon: 'code',
    verifiedSkills: [
      'Python 3 Core',
      'File I/O Pipelines',
      'Data Analytics Foundations',
      'Exception Handling',
    ],
    details:
      'Industry-verified IBM SkillsBuild track focused on writing modular Python scripts, structured data parsing, and analytical workflows.',
  },
  {
    id: 'wadhwani',
    issuerTag: 'WADHWANI FOUNDATION',
    title: 'Innovation & Entrepreneurship',
    description:
      'Professional credential in design thinking, customer empathy validation, product architecture lifecycles, and technology venture development.',
    organization: 'Global Enterprise',
    status: 'Certified',
    icon: 'lightbulb',
    verifiedSkills: [
      'Design Thinking',
      'MVP Prototyping',
      'Problem Discovery',
      'Venture Architecture',
    ],
    details:
      'Trained in translating technical engineering prototypes into viable user-centric products with structured market validation.',
  },
  {
    id: 'sih',
    issuerTag: 'GOVERNMENT OF INDIA',
    title: 'Smart India Hackathon (SIH)',
    description:
      "Participation & Finalist Certificate in India's premier nationwide innovation hackathon solving critical digital governance and technical problem statements.",
    organization: 'National Level',
    status: 'Finalist Node',
    icon: 'trophy',
    verifiedSkills: [
      'Rapid 36-Hr Prototyping',
      'System Architecture',
      'Team Collaboration',
      'Technical Pitching',
    ],
    details:
      'Collaborated in an interdisciplinary engineering squad to design and present an end-to-end software solution for national problem statements under strict hackathon deadlines.',
  },
];
