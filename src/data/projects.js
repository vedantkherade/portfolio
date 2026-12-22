import invoiceAiImg from '../assets/projects/InvoiceAI-img.png';
import spendsyncImg from '../assets/projects/Spendsync.png';
import recipioImg from '../assets/projects/Recipio-img.png';
import cryptoPulseImg from '../assets/projects/cryptopulse.png';
import finTrackrImg from '../assets/projects/FinTrackr.png';
import educationWebsiteImg from '../assets/projects/education-website.png';

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'frontend', label: 'Frontend' },
];

export const PROJECTS = [
  {
    id: 'invoiceai',
    name: 'InvoiceAI',
    category: 'fullstack',
    categories: ['fullstack'],
    categoryLabel: 'Full Stack · AI',
    description:
      'AI-powered invoice generator built with MERN and Gemini API for automated invoice creation, secure user authentication, PDF exports, and invoice management.',
    highlights: [
      'Automated invoice generation via Gemini API',
      'Secure authentication & PDF exports',
      'REST API integration & MongoDB persistence',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Gemini API'],
    liveUrl: import.meta.env.VITE_INVOICEAI_LIVE_URL || 'https://invoiceai-360x.onrender.com/',
    liveEnvVar: 'VITE_INVOICEAI_LIVE_URL',
    githubUrl: import.meta.env.VITE_INVOICEAI_GITHUB_URL || 'https://github.com/vedantkherade/InvoiceAI',
    displayHost: 'invoiceai-360x.onrender.com',
    isLiveConfigured: true,
    isGithubPlaceholder: false,
    image: invoiceAiImg,
    mockupType: 'invoice',
    accentGradient: 'linear-gradient(135deg, #e2dcff, #d3f9ec)',
    caseStudy: {
      problem:
        'Creating formatted, itemized invoices manually is repetitive and error-prone. Users needed a fast way to generate structured invoices from plain natural-language prompts with exportable PDF records.',
      architecture: [
        { label: 'React + Tailwind UI', detail: 'Invoice editor & PDF export' },
        { label: 'Node + Express API', detail: 'Protected REST endpoints' },
        { label: 'Gemini API', detail: 'AI invoice extraction' },
        { label: 'MongoDB', detail: 'User & invoice persistence' },
      ],
      whatBroke:
        'LLM responses occasionally returned inconsistent text formatting or markdown wrappers instead of strict JSON line items, breaking invoice totals and schema validation.',
      howFixed:
        'Enforced structured JSON parsing with server-side schema normalization in Express before persisting documents to MongoDB and rendering PDFs.',
    },
  },
  {
    id: 'spendsync',
    name: 'Spendsync',
    category: 'fullstack',
    categories: ['fullstack'],
    categoryLabel: 'Full Stack · Finance',
    description:
      'Spendsync is a full-stack finance dashboard to track income, expenses, and savings with interactive charts, analytics, and recent transactions.',
    highlights: [
      'Track income, expenses, and savings',
      'Interactive analytics & visual charts',
      'Recent transactions with MERN REST API',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: import.meta.env.VITE_SPENDSYNC_LIVE_URL || 'https://spendsync-1wix.onrender.com/',
    liveEnvVar: 'VITE_SPENDSYNC_LIVE_URL',
    githubUrl: 'https://github.com/vedantkherade/SpendSync',
    displayHost: 'spendsync-1wix.onrender.com',
    isLiveConfigured: true,
    isGithubPlaceholder: false,
    image: spendsyncImg,
    mockupType: 'spendsync',
    accentGradient: 'linear-gradient(135deg, #d3f9ec, #d0e4ff)',
    caseStudy: {
      problem:
        'Managing personal cash flow across scattered categories makes it hard to spot spending trends and savings ratios at a glance.',
      architecture: [
        { label: 'React + Tailwind', detail: 'Dashboard charts & filters' },
        { label: 'Node + Express', detail: 'Auth & aggregation endpoints' },
        { label: 'MongoDB', detail: 'Income & expense collections' },
      ],
      whatBroke:
        'Client-side recalculations across unsorted transaction records led to mismatched monthly totals whenever entries were added or deleted.',
      howFixed:
        'Moved balance and category summary aggregation to structured Express API responses backed by indexed MongoDB queries.',
    },
  },
  {
    id: 'recipio',
    name: 'Recipio',
    category: 'mobile',
    categories: ['fullstack', 'mobile'],
    categoryLabel: 'Mobile · Full Stack',
    description:
      'React Native recipe finder app with recipe search, video tutorials, favorites sync, and PostgreSQL-powered filtering for ingredients, cuisine, and preparation time.',
    highlights: [
      'Recipe search with integrated video tutorials',
      'Favorites sync across user sessions',
      'PostgreSQL filtering by ingredient, cuisine & time',
    ],
    technologies: ['React Native', 'Expo', 'Express.js', 'PostgreSQL'],
    liveUrl: import.meta.env.VITE_RECIPIO_LIVE_URL || 'https://recipio-gwl.vercel.app/',
    liveEnvVar: 'VITE_RECIPIO_LIVE_URL',
    githubUrl: 'https://github.com/vedantkherade/recipio',
    displayHost: 'recipio-gwl.vercel.app',
    isLiveConfigured: true,
    isGithubPlaceholder: false,
    image: recipioImg,
    mockupType: 'recipio',
    accentGradient: 'linear-gradient(135deg, #fff0c9, #ffd9c9)',
    caseStudy: {
      problem:
        'Home cooks searching by available ingredients often get bogged down by cluttered blogs instead of structured filters, prep times, and step-by-step video guides.',
      architecture: [
        { label: 'React Native + Expo', detail: 'Mobile discovery & player UI' },
        { label: 'Express.js API', detail: 'Filter & favorites endpoints' },
        { label: 'PostgreSQL', detail: 'Relational recipe & favorites store' },
      ],
      whatBroke:
        'Multi-criteria filtering across ingredients, cuisine, and preparation time caused slow sequential lookups and duplicate favorites entries on rapid taps.',
      howFixed:
        'Parameterized relational SQL queries in Express for fast combined filtering and enforced idempotent favorite toggles in PostgreSQL.',
    },
  },
  {
    id: 'cryptopulse',
    name: 'CryptoPulse',
    category: 'frontend',
    categories: ['frontend'],
    categoryLabel: 'Frontend · Market Data',
    description:
      'CryptoPulse is a crypto monitoring platform to track live market prices in real-time with charts, analytics, and recent market trends and insights data analysis.',
    highlights: [
      'Live market price tracking & analytics',
      'Interactive historical charts with Chart.js',
      'Responsive Material UI & Framer Motion UI',
    ],
    technologies: ['React', 'Material UI', 'Framer Motion', 'Chart.js'],
    liveUrl: 'https://cryptopulse-live.netlify.app/',
    liveEnvVar: 'VITE_CRYPTOPULSE_LIVE_URL',
    githubUrl: import.meta.env.VITE_CRYPTOPULSE_GITHUB_URL || 'https://github.com/vedantkherade/CryptoPulse',
    displayHost: 'cryptopulse-live.netlify.app',
    isLiveConfigured: true,
    isGithubPlaceholder: false,
    image: cryptoPulseImg,
    mockupType: 'cryptopulse',
    accentGradient: 'linear-gradient(135deg, #ffd9e8, #d9d4ff)',
    caseStudy: {
      problem:
        'Dense cryptocurrency tables and market charts often overwhelm mobile screens with horizontal overflow and janky state transitions.',
      architecture: [
        { label: 'React + Chart.js', detail: 'Market series & comparisons' },
        { label: 'Material UI', detail: 'Responsive grid & cards' },
        { label: 'Framer Motion', detail: 'GPU-composited transitions' },
      ],
      whatBroke:
        'Animating layout-heavy properties on long market lists introduced frame drops on smaller viewports and crowded narrow mobile layouts.',
      howFixed:
        'Restructured layouts using Material UI responsive breakpoints and restricted Framer Motion animations to transform and opacity for smooth rendering.',
    },
  },
  {
    id: 'fintrackr',
    name: 'FinTrackr',
    category: 'fullstack',
    categories: ['fullstack'],
    categoryLabel: 'Full Stack · Finance',
    description:
      'FinTrackr is a personal finance management app built with React.js, Ant Design, and Firebase, with authentication and real-time Firestore data synchronization.',
    highlights: [
      'Track and manage financial activities',
      'Firebase authentication & user isolation',
      'Real-time Firestore data synchronization',
    ],
    technologies: ['React', 'Ant Design', 'Firebase'],
    liveUrl: 'https://fintrackr-finance-tracker.netlify.app/',
    liveEnvVar: 'VITE_FINTRACKR_LIVE_URL',
    githubUrl: import.meta.env.VITE_FINTRACKR_GITHUB_URL || 'https://github.com/vedantkherade/FinTrackr',
    displayHost: 'fintrackr-finance-tracker.netlify.app',
    isLiveConfigured: true,
    isGithubPlaceholder: false,
    image: finTrackrImg,
    mockupType: 'fintrackr',
    accentGradient: 'linear-gradient(135deg, #d0e4ff, #e2dcff)',
    caseStudy: {
      problem:
        'Users tracking daily income and expenses needed an intuitive dashboard where entries sync immediately across sessions without managing a separate manual backend.',
      architecture: [
        { label: 'React + Ant Design', detail: 'Tables, modals & summary UI' },
        { label: 'Firebase Auth', detail: 'User sign-in & UID isolation' },
        { label: 'Cloud Firestore', detail: 'Scoped transaction collections' },
      ],
      whatBroke:
        'Unscoped Firestore queries and stale component state caused duplicate renders or temporary flashes of old data when switching accounts or adding rapid transactions.',
      howFixed:
        'Scoped Firestore queries strictly by authenticated user UID with proper listener cleanup on unmount and deterministic sorting by transaction timestamp.',
    },
  },
  {
    id: 'education-website',
    name: 'Education Website',
    category: 'fullstack',
    categories: ['fullstack'],
    categoryLabel: 'Full Stack · PHP & MySQL',
    description:
      'A dynamic education platform offering interactive learning for students with admin features for course creation, editing, and management.',
    highlights: [
      'Interactive learning interface for students',
      'Admin features for course creation & editing',
      'PHP backend with MySQL course storage',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    liveUrl: import.meta.env.VITE_EDUCATION_LIVE_URL || '',
    liveEnvVar: 'VITE_EDUCATION_LIVE_URL',
    githubUrl: 'https://github.com/vedantkherade/Education_website',
    displayHost: 'github.com/vedantkherade/Education_website',
    isLiveConfigured: Boolean(import.meta.env.VITE_EDUCATION_LIVE_URL),
    isGithubPlaceholder: false,
    image: educationWebsiteImg,
    mockupType: 'education',
    accentGradient: 'linear-gradient(135deg, #e2dcff, #d0f3ff)',
    caseStudy: {
      problem:
        'Instructors needed a centralized web portal to publish and update course content while giving students a clean, structured browsing and learning experience.',
      architecture: [
        { label: 'HTML5 + CSS3 + JS', detail: 'Responsive student & admin UI' },
        { label: 'PHP Server', detail: 'Form handling & admin routes' },
        { label: 'MySQL Database', detail: 'Courses & content records' },
      ],
      whatBroke:
        'Unvalidated admin course updates and mixed relative asset paths led to broken course thumbnails and inconsistent course state after edits.',
      howFixed:
        'Standardized server-side PHP CRUD handlers and validated MySQL update queries so course creation, edits, and listings stay consistent.',
    },
  },
];
