/**
 * Editable portfolio content for Dushyant Narendrabhai Busa.
 * Update skills, projects, education, and journey milestones directly in this file.
 */

export type SkillLevel = 'Familiar' | 'Basic' | 'Learning';

export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend Development' | 'Programming Languages' | 'Computer Science';
  level: SkillLevel;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  category: SkillItem['category'];
  description: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  featured?: boolean;
  status: 'Featured Project' | 'In Progress' | 'Live';
  shortDescription: string;
  problemStatement?: string;
  fullDescription: string;
  technologies: string[];
  techNote?: string;
  visualType: 'campus-map' | 'portfolio';
  imageSrc?: string;
  imageAlt?: string;
  previewCaption?: string;
  githubUrl?: string;
  githubLabel?: string;
  liveDemoUrl?: string;
  liveDemoLabel?: string;
  notes: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  detail: string;
}

export interface JourneyMilestone {
  id: string;
  step: string;
  title: string;
  description: string;
}

export const RESUME_PDF_PATH = '/Dushyant_Busa_Resume.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Dushyant_Busa_Resume.pdf';

export const PERSONAL_INFO = {
  logo: 'DB.',
  fullName: 'Dushyant Narendrabhai Busa',
  displayName: 'Dushyant Busa',
  location: 'Rajkot, Gujarat, India',
  roleIdentity: 'Student Developer · Web Development Enthusiast',
  careerGoal: 'Aspiring Full Stack Developer',
  degree: 'Bachelor of Computer Applications (BCA)',
  university: 'Darshan University',
  academicYear: 'Second Year',
  expectedGraduation: '2028',
  email: 'dusyantbusa@gmail.com',
  phone: '9510329185',
  githubUrl: 'https://github.com/dushyantbusa-gif',
  githubHandle: 'github.com/dushyantbusa-gif',
  portfolioRepoUrl: 'https://github.com/dushyantbusa-gif/my-portfolio-website-',
  linkedinUrl: 'https://www.linkedin.com/in/dushyant-busa-4a98a6452/',
  linkedinHandle: 'linkedin.com/in/dushyant-busa-4a98a6452',
  footerSummary:
    'Second-year BCA student at Darshan University learning modern web development and building practical projects.',
  resumeProfileSummary:
    'BCA student with foundational knowledge of programming and web development. Eager to strengthen technical skills, learn new technologies, and contribute to practical projects.',
  resumeCareerObjective:
    'Seeking an opportunity to apply my foundational programming and web development knowledge, improve my practical skills, and contribute to a team while continuing to learn and grow.',
};

export const HERO_CONTENT = {
  heading: "Hi, I'm Dushyant Busa.",
  subheading:
    'An aspiring Full Stack Developer exploring the web and building ideas into real projects.',
  supportingText:
    "I'm currently pursuing BCA at Darshan University, learning modern web technologies and improving my programming skills through practical projects.",
  location: 'Rajkot, Gujarat, India',
};

export const ABOUT_CONTENT = {
  heading: 'A little about me.',
  paragraphs: [
    "I'm Dushyant Busa, a second-year Bachelor of Computer Applications (BCA) student at Darshan University in Rajkot, Gujarat. My interest in technology began with learning how programs think and solve everyday problems.",
    'In college, I focus on building clear fundamentals in programming languages like C and Java, alongside computer science coursework in database management and data structures. Outside of lectures, I spend my time learning modern web development—moving from HTML and CSS into JavaScript, React.js, and Python.',
    "My goal is to become a Full Stack Developer by consistently building practical personal projects, understanding how frontend interfaces connect with backend systems, and writing clean, maintainable code.",
  ],
  quickFacts: [
    { label: 'Education', value: 'BCA, Second Year' },
    { label: 'University', value: 'Darshan University' },
    { label: 'Location', value: 'Rajkot, Gujarat, India' },
    { label: 'Expected Graduation', value: '2028' },
    { label: 'Languages', value: 'Gujarati, Hindi, English (Basic)' },
  ],
};

/**
 * Editable Skills Data (No fake percentages or advanced claims).
 * Change any `level` between 'Familiar' | 'Basic' | 'Learning'.
 */
export const SKILL_GROUPS: SkillCategoryGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    category: 'Frontend Development',
    description: 'Building responsive layouts, structured pages, and interactive interfaces.',
    skills: [
      { id: 'html', name: 'HTML', category: 'Frontend Development', level: 'Familiar' },
      { id: 'css', name: 'CSS', category: 'Frontend Development', level: 'Familiar' },
      { id: 'javascript', name: 'JavaScript', category: 'Frontend Development', level: 'Basic' },
      { id: 'react', name: 'React.js', category: 'Frontend Development', level: 'Learning' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    category: 'Programming Languages',
    description: 'Developing core problem-solving logic and object-oriented thinking.',
    skills: [
      { id: 'c', name: 'C', category: 'Programming Languages', level: 'Basic' },
      { id: 'java', name: 'Java', category: 'Programming Languages', level: 'Basic' },
      { id: 'python', name: 'Python', category: 'Programming Languages', level: 'Learning' },
    ],
  },
  {
    id: 'cs',
    title: 'Computer Science',
    category: 'Computer Science',
    description: 'Academic foundations that support full-stack software development.',
    skills: [
      { id: 'dbms', name: 'DBMS', category: 'Computer Science', level: 'Learning' },
      {
        id: 'data-structures',
        name: 'Data Structures',
        category: 'Computer Science',
        level: 'Learning',
      },
    ],
  },
];

/**
 * Editable Projects List.
 * To add a new project, append a ProjectItem object below.
 * Never add fake screenshots, unverified repos, or fake live links.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'darshan-university-3d-campus-map',
    number: '01',
    title: 'Darshan University 3D Campus Map',
    featured: true,
    status: 'Featured Project',
    shortDescription:
      "An interactive 3D campus map project focused on visualizing Darshan University's campus and helping students explore campus locations.",
    problemStatement:
      'New students and visitors often find it difficult to visualize a university campus layout and locate buildings from plain text directions or flat maps. This project focuses on representing the campus in 3D so locations are easier to understand and explore.',
    fullDescription:
      "An interactive 3D campus map project focused on visualizing Darshan University's campus and helping students explore campus locations.",
    technologies: [],
    techNote: 'Exact tech stack pending public repository verification',
    visualType: 'campus-map',
    previewCaption: 'Concept Schematic',
    githubUrl: 'https://github.com/dushyantbusa-gif/Darshan-University-3D-Map-',
    githubLabel: 'View Repository',
    notes: [
      'GitHub repository link is currently private or not yet indexed publicly (returned HTTP 404 during inspection).',
      'No features, frameworks, or live demo links have been guessed or invented.',
      'Visual preview is an architectural isometric concept schematic—add a genuine screenshot via `imageSrc` in `src/data/portfolioData.ts` when ready.',
    ],
  },
  {
    id: 'personal-portfolio',
    number: '02',
    title: 'Personal Portfolio Website',
    status: 'Live',
    shortDescription:
      'My personal portfolio website showcasing my technical skills, education, projects, and developer journey.',
    fullDescription:
      'A minimal, editorial light-theme portfolio built to present my technical skills, academic background, real projects, and developer journey with clarity and responsive polish across mobile and desktop.',
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'Motion', 'Lucide Icons'],
    visualType: 'portfolio',
    previewCaption: 'Live Layout Preview',
    githubUrl: 'https://github.com/dushyantbusa-gif/my-portfolio-website-',
    githubLabel: 'View Repository',
    liveDemoUrl: '#home',
    liveDemoLabel: 'Live Site',
    notes: [
      'Verified public GitHub repository (`my-portfolio-website-`, main branch; primarily TypeScript, HTML, and CSS).',
      'Features accessible navigation, reduced-motion support, honest skill levels, and official resume preview & PDF download.',
      'Source repo currently has no published screenshot images, so this card displays an accurate live composition of the site.',
    ],
  },
];

export const EDUCATION_PRIMARY: EducationEntry = {
  id: 'bca-darshan',
  institution: 'Darshan University',
  degree: 'Bachelor of Computer Applications (BCA)',
  period: 'Second Year · Expected Graduation: 2028',
  location: 'Rajkot, Gujarat, India',
  detail:
    'Focused on programming fundamentals, web development, database management systems, and data structures.',
};

export const EDUCATION_PRIOR: EducationEntry[] = [
  {
    id: 'class-12',
    institution: 'Higher Secondary Examination',
    degree: 'Class XII',
    period: '2025',
    location: 'Gujarat Board',
    detail: '91.91 Percentile Rank',
  },
  {
    id: 'class-10',
    institution: 'Secondary School Examination',
    degree: 'Class X',
    period: '2023',
    location: 'Gujarat Board',
    detail: '88.61 Percentile Rank',
  },
];

/**
 * Editable Developer Journey Milestones (No invented exact dates).
 */
export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'step-1',
    step: '01',
    title: 'Started Learning Programming',
    description:
      'Built comfort with logical thinking, loops, conditions, and structured problem solving through foundational C and Java coursework.',
  },
  {
    id: 'step-2',
    step: '02',
    title: 'Learned HTML and CSS',
    description:
      'Practiced semantic page structure, responsive layouts with Flexbox and Grid, and clean visual spacing across devices.',
  },
  {
    id: 'step-3',
    step: '03',
    title: 'Started JavaScript',
    description:
      'Began adding client-side interactivity, event handling, and dynamic behavior to web pages.',
  },
  {
    id: 'step-4',
    step: '04',
    title: 'Explored React.js',
    description:
      'Started learning component-based architecture, props, state, and reusable UI design using React and TypeScript.',
  },
  {
    id: 'step-5',
    step: '05',
    title: 'Started Building Personal Projects',
    description:
      'Applying classroom concepts to real projects like Darshan University 3D Campus Map and this personal portfolio.',
  },
  {
    id: 'step-6',
    step: '06',
    title: 'Exploring Full Stack Development',
    description:
      'Continuing to strengthen Python, DBMS, and Data Structures fundamentals while working toward full stack web development.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
