// ============ EDIT ME ============
// Everything shown on the site lives here.
export const SITE = {
  name: 'Sangram Kailas Satpute',
  short: 'Sangram Satpute',
  email: 'sangramsatpute616@gmail.com',
  location: 'Sangamner, Maharashtra, India',
  github: 'https://github.com/Sangram-Satpute',
  // Paste your LinkedIn profile URL here. The LinkedIn buttons stay hidden until you do.
  linkedin: '',
  resume: '/Sangram_Satpute_Resume.pdf',
  repos: {
    certificates: 'https://github.com/Sangram-Satpute/Technorbit',
    experience: 'https://github.com/Sangram-Satpute/experience',
    eduskills: 'https://github.com/Sangram-Satpute/eduskills_internship',
  },
}

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const TITLES = ['Software Developer', 'Java Full Stack Developer', 'Python Developer', 'Cloud & Technology Enthusiast']

export const ABOUT = [
  'I am a final-year Information Technology engineering student passionate about software development, full-stack engineering, cloud technologies, and building practical solutions to real-world problems. I enjoy developing scalable applications, exploring modern technologies, and continuously improving my technical skills.',
  'I have worked across Python Full Stack, the MERN stack and AI-based application development, building REST APIs and Django and Flask apps during my internship at Edunet Foundation. I am looking for a Software Engineer role.',
]

export const FACTS = [
  { value: '9.71', label: 'CGPA in TE, SPPU' },
  { value: 'Dec 2025 – Feb 2026', label: 'Python Full Stack internship' },
  { value: '2027', label: 'Expected graduation' },
]

export const SKILLS = [
  { title: 'Programming', icon: 'code', items: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'SQL'] },
  { title: 'Frontend', icon: 'layout', items: ['HTML5', 'CSS3', 'Bootstrap', 'React.js'] },
  { title: 'Backend', icon: 'server', items: ['Spring Boot', 'Django', 'Flask', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Database', icon: 'database', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'DBMS'] },
  { title: 'Tools', icon: 'wrench', items: ['Git', 'GitHub', 'VS Code', 'Maven', 'Figma', 'Jupyter Notebook'] },
  { title: 'Other', icon: 'sparkles', items: ['Data Structures & Algorithms', 'OOP', 'Cloud Fundamentals', 'AI/ML Fundamentals', 'Tableau'] },
]

// repo: paste the project's real GitHub URL. Empty = the button points to your GitHub profile.
// demo: paste a live URL only if it is really deployed. Empty = no Live Demo button.
export const PROJECTS = [
  {
    id: 'aiops360',
    art: 'ops',
    name: 'AIOps360',
    tagline: 'Intelligent IT Operations Monitoring Platform',
    features: [
      'Real-time system monitoring',
      'CPU, RAM, disk and network monitoring',
      'Process management',
      'Risk-level detection',
      'Alert management',
      'Monitoring dashboard',
    ],
    stack: ['Python', 'Django', 'SQLite', 'JavaScript', 'Chart.js', 'psutil'],
    repo: '',
    demo: '',
  },
  {
    id: 'finshield',
    art: 'shield',
    name: 'FinShield',
    tagline: 'Smart UPI Fraud Detection and Personal Finance Tracker',
    features: [
      'Fraud detection concept',
      'Financial transaction analysis',
      'Personal expense tracking',
      'Transaction insights',
    ],
    stack: ['Python', 'Machine Learning', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    repo: '',
    demo: '',
  },
  {
    id: 'mediclear',
    art: 'doc',
    name: 'MediClear',
    tagline: 'AI Medical Report Simplifier',
    features: [
      'Medical report text extraction',
      'Simplified medical terminology',
      'Report explanation',
      'Clear and understandable output',
    ],
    stack: ['Python', 'Django', 'OCR', 'HTML', 'CSS', 'JavaScript'],
    repo: '',
    demo: '',
  },
]

export const INTERNSHIP = {
  role: 'Python Full Stack Development Internship',
  org: 'Edunet Foundation (Remote)',
  period: 'December 2025 – February 2026',
  work: [
    'Developed responsive web applications with Python, Django, Flask and Bootstrap.',
    'Built REST APIs for frontend and backend integration.',
    'Worked with MongoDB and MySQL, and used Git and GitHub for collaboration.',
    'Integrated AI-based features, then tested, debugged and optimized performance.',
  ],
  outcomes: [
    { icon: 'users', label: 'Team collaboration' },
    { icon: 'puzzle', label: 'Problem-solving' },
    { icon: 'rocket', label: 'Project development' },
    { icon: 'message', label: 'Communication' },
    { icon: 'clock', label: 'Time management' },
  ],
}

export const EDUCATION = [
  { title: 'Bachelor of Engineering, Information Technology', place: 'Amrutvahini College of Engineering, Sangamner · Savitribai Phule Pune University', when: 'Expected graduation 2027', note: 'Final year' },
  { title: 'Third Year (TE)', place: 'SPPU, Pune', when: '2025–26', note: '9.71 CGPA · Distinction' },
  { title: 'Second Year (SE)', place: 'SPPU, Pune', when: '2024–25', note: '9.20 CGPA · Distinction' },
  { title: 'First Year (FE)', place: 'SPPU, Pune', when: '2023–24', note: '8.88 CGPA · Distinction' },
  { title: 'HSC', place: 'Chandaneshwar Jr College · State Board', when: '2022–23', note: '74.17% · Distinction' },
  { title: 'SSC', place: 'Chandaneshwar Vidyalaya · State Board', when: '2020–21', note: '85.80% · Distinction' },
]

export const CERTS = [
  { name: 'Core Java', by: 'Technorbit', link: 'certificates' },
  { name: 'Advanced Java', by: 'Technorbit', link: 'certificates' },
  { name: 'Data Structures and Algorithms (using C)', by: 'Technorbit', link: 'certificates' },
  { name: 'SQL', by: 'Technorbit', link: 'certificates' },
  { name: 'C Programming', by: 'Technorbit', link: 'certificates' },
  { name: 'C++ Programming', by: 'Technorbit', link: 'certificates' },
  { name: 'DBMS', by: 'NPTEL', link: null },
  { name: 'DSBDA', by: 'NPTEL', link: null },
]

export const ACHIEVEMENTS = ['Awarded for Outstanding Academic Performance', '9.71 CGPA in TE at SPPU, with Distinction']
