export const HERO_TECH_LABELS = [
  'React.js',
  'Node.js',
  'Express.js',
  'JavaScript',
  'SQL',
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive, accessible, and interactive user interfaces',
    accent: 'purple',
    items: [
      { name: 'HTML5', iconKey: 'html5', color: '#E34F26' },
      { name: 'CSS3', iconKey: 'css3', color: '#1572B6' },
      { name: 'JavaScript', iconKey: 'javascript', color: '#F7DF1E' },
      { name: 'React.js', iconKey: 'react', color: '#61DAFB' },
      { name: 'Next.js', iconKey: 'nextjs', color: 'currentColor' },
      { name: 'React Native', iconKey: 'reactnative', color: '#61DAFB' },
      { name: 'Redux Toolkit', iconKey: 'redux', color: '#764ABC' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', color: '#06B6D4' },
      { name: 'Material UI', iconKey: 'mui', color: '#007FFF' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Scalable server logic and RESTful service architecture',
    accent: 'teal',
    items: [
      { name: 'Node.js', iconKey: 'nodejs', color: '#339933' },
      { name: 'Express.js', iconKey: 'express', color: 'currentColor' },
      { name: 'REST APIs', iconKey: 'api', color: '#5B3DF5' },
      { name: 'JWT', iconKey: 'jwt', color: '#D63AFF' },
      { name: 'Socket.io', iconKey: 'socketio', color: 'currentColor' },
      { name: 'Redis', iconKey: 'redis', color: '#DC382D' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational and NoSQL data modeling and operations',
    accent: 'purple',
    items: [
      { name: 'MongoDB', iconKey: 'mongodb', color: '#47A248' },
      { name: 'PostgreSQL', iconKey: 'postgresql', color: '#4169E1' },
      { name: 'SQL', iconKey: 'sql', color: '#00A58E' },
      { name: 'Firebase', iconKey: 'firebase', color: '#FFCA28' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Version control, API testing, and daily engineering workflow',
    accent: 'teal',
    items: [
      { name: 'Git', iconKey: 'git', color: '#F05032' },
      { name: 'GitHub', iconKey: 'github', color: 'currentColor' },
      { name: 'VS Code', iconKey: 'vscode', color: '#007ACC' },
      { name: 'Postman', iconKey: 'postman', color: '#FF6C37' },
      { name: 'AWS', iconKey: 'aws', color: '#FF9900' },
      { name: 'GenAI', iconKey: 'genai', color: '#8B5CF6' },
      { name: 'Google Cloud', iconKey: 'gcp', color: '#4285F4' },
    ],
  },
];

// Dynamically mirrors every skill listed in the Skills cards
export const MARQUEE_TECH = SKILL_CATEGORIES.flatMap((category) =>
  category.items.map((item) => item.name)
);

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Frontend',
    description: 'Crafting responsive, component-driven interfaces with clean state management and modern styling.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS'],
    iconKey: 'frontend',
  },
  {
    step: '02',
    title: 'Backend',
    description: 'Building modular server architectures, authentication flows, and well-structured endpoints.',
    technologies: ['Node.js', 'Express.js', 'REST APIs'],
    iconKey: 'backend',
  },
  {
    step: '03',
    title: 'Database',
    description: 'Designing reliable schemas, managing queries, and ensuring data integrity across SQL and NoSQL stores.',
    technologies: ['MongoDB', 'PostgreSQL', 'SQL'],
    iconKey: 'database',
  },
  {
    step: '04',
    title: 'Integration',
    description: 'Connecting frontend and backend layers seamlessly through API integration, debugging, and deployment.',
    technologies: ['API integration', 'Debugging', 'Deployment'],
    iconKey: 'integration',
  },
];
