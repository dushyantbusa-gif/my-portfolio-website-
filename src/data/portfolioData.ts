export interface TechnicalSkill {
  id: string;
  name: string;
  category: 'Frontend Development' | 'Programming Fundamentals';
  summary: string;
  keyTopics: string[];
  codePreview: string;
}

export interface AICreativeSkill {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: 'AI Creative Tools / Workflows';
  focusArea: string;
  description: string;
  workflows: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'Frontend Development' | 'Programming Fundamentals' | 'AI Creative Tools / Workflows';
  statusLabel: string;
  description: string;
  technologies: string[];
  techStack: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  scoreOrDetail: string;
  description: string;
  highlights: string[];
}

export const RESUME_PDF_PATH = '/Dushyant_Busa_Resume.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Dushyant_Busa_Resume.pdf';

export const PERSONAL_INFO = {
  fullName: 'Dushyant Narendrabhai Busa',
  shortName: 'Dushyant Busa',
  professionalTitle: 'Frontend Developer | AI Creative Technologist',
  roleHeadline: 'BCA Student · Frontend Developer · AI Creative Explorer',
  location: 'Rajkot, Gujarat, India',
  email: 'dusyantbusa@gmail.com',
  phone: '9510329185',
  github: 'https://github.com/dushyantbusa-gif',
  githubHandle: 'github.com/dushyantbusa-gif',
  linkedin: 'https://www.linkedin.com/in/dushyant-busa-4a98a6452/',
  linkedinHandle: 'linkedin.com/in/dushyant-busa-4a98a6452',
  educationSummary: 'BCA (2nd Year) · Darshan University · Expected Graduation: 2028',
  experienceStatus: 'Fresher — Open to Frontend Developer Internships & Entry-Level Roles',
  profileSummary:
    'BCA student with foundational knowledge of programming and web development. Eager to strengthen technical skills, learn new technologies, and contribute to practical projects.',
  careerObjective:
    'Seeking an opportunity to apply my foundational programming and web development knowledge, improve my practical skills, and contribute to a team while continuing to learn and grow.',
};

export const HERO_IMAGE = '/src/assets/images/hero_frontend_developer_setup_1795845253020.jpg';

export const HERO_HIGHLIGHTS = [
  {
    value: 'BCA · 2nd Year',
    label: 'Darshan University',
    context: 'Bachelor of Computer Applications · Expected Graduation: 2028',
  },
  {
    value: '91.91 PR',
    label: 'Class XII Percentile Rank',
    context: 'Higher Secondary Examination completed in 2025',
  },
  {
    value: '88.61 PR',
    label: 'Class X Percentile Rank',
    context: 'Secondary School Examination completed in 2023',
  },
  {
    value: 'Fresher',
    label: 'Open to Internships',
    context: 'Seeking frontend developer internships & entry-level web roles',
  },
];

export const SKILL_CATEGORY_OVERVIEW = [
  {
    id: 'cat-frontend',
    category: 'Frontend Development',
    skills: ['HTML', 'CSS', 'JavaScript'],
    summary: 'Semantic HTML5 markup, responsive CSS Grid/Flexbox layouts, and interactive DOM scripting.',
  },
  {
    id: 'cat-programming',
    category: 'Programming Fundamentals',
    skills: ['C', 'Java'],
    summary: 'Structured procedural logic in C and Object-Oriented Programming (OOP) fundamentals in Java.',
  },
  {
    id: 'cat-ai-creative',
    category: 'AI Creative Tools / Workflows',
    skills: ['AI Image Generation', 'AI Video Generation', 'AI-Assisted Creative Workflows'],
    summary: 'Exploring generative visual media, prompt direction, and AI-assisted UI ideation.',
  },
];

export const TECHNICAL_SKILLS: TechnicalSkill[] = [
  {
    id: 'skill-html',
    name: 'HTML',
    category: 'Frontend Development',
    summary:
      'Structuring semantic, accessible, and well-organized web pages with clean document hierarchy and modern HTML5 elements.',
    keyTopics: [
      'Semantic HTML5 Layout Elements',
      'Forms, Inputs & Validation Attributes',
      'SEO Meta Tags & Accessible Document Structure',
    ],
    codePreview: `<header>\n  <h1>Dushyant Narendrabhai Busa</h1>\n  <p>Frontend Developer | AI Creative Technologist</p>\n</header>`,
  },
  {
    id: 'skill-css',
    name: 'CSS',
    category: 'Frontend Development',
    summary:
      'Styling responsive layouts for mobile, tablet, and desktop screens using Flexbox, CSS Grid, custom properties, and clean visual transitions.',
    keyTopics: [
      'Responsive Design & Media Queries',
      'Flexbox & CSS Grid Layouts',
      'Modern Dark UI Styling & Smooth Transitions',
    ],
    codePreview: `.portfolio-card {\n  display: grid;\n  background: #0F0F16;\n  border: 1px solid #232334;\n  border-radius: 16px;\n}`,
  },
  {
    id: 'skill-javascript',
    name: 'JavaScript',
    category: 'Frontend Development',
    summary:
      'Building interactive user interfaces, handling DOM events, managing client-side state, and creating dynamic web behaviors.',
    keyTopics: [
      'DOM Manipulation & Event Handling',
      'ES6+ Functions, Arrays & Objects',
      'Interactive UI Logic & Dynamic Filtering',
    ],
    codePreview: `const filterSkills = (skills, category) =>\n  skills.filter((item) => item.category === category);`,
  },
  {
    id: 'skill-c',
    name: 'C',
    category: 'Programming Fundamentals',
    summary:
      'Foundational procedural programming, structured logic, control flow, arrays, functions, and step-by-step algorithmic problem solving.',
    keyTopics: [
      'Control Structures & Loops',
      'Functions, Arrays & Pointers Basics',
      'Logical Thinking & Structured Problem Solving',
    ],
    codePreview: `#include <stdio.h>\nint main() {\n  printf("Foundational C Programming\\n");\n  return 0;\n}`,
  },
  {
    id: 'skill-java',
    name: 'Java',
    category: 'Programming Fundamentals',
    summary:
      'Object-oriented programming fundamentals including classes, objects, inheritance, encapsulation, and core Java syntax.',
    keyTopics: [
      'Object-Oriented Programming (OOP) Concepts',
      'Classes, Methods & Constructors',
      'Core Java Syntax & Problem Solving',
    ],
    codePreview: `public class Portfolio {\n  public static void main(String[] args) {\n    System.out.println("Dushyant Busa - BCA");\n  }\n}`,
  },
];

export const RELEVANT_STRENGTHS = [
  'Foundational programming knowledge in C and Java',
  'Basic web development knowledge using HTML, CSS, and JavaScript',
  'Logical thinking and structured problem-solving',
  'Willingness to learn and adapt to new technologies',
];

export const PERSONAL_INTERESTS = [
  'Web Development',
  'Programming',
  'Problem Solving',
  'Exploring New Technologies',
];

export const LANGUAGES_SPOKEN = [
  { name: 'Gujarati', proficiency: 'Native / Fluent' },
  { name: 'Hindi', proficiency: 'Proficient' },
  { name: 'English', proficiency: 'Basic' },
];

export const AI_CREATIVE_SKILLS: AICreativeSkill[] = [
  {
    id: 'ai-image-generation',
    title: 'AI Image Generation',
    subtitle: 'Visual concept creation, prompt crafting, and digital asset experimentation.',
    categoryLabel: 'AI Creative Tools / Workflows',
    focusArea: 'Generative Visual Media · Prompt Design',
    description:
      'Creating high-contrast visual concepts, UI inspiration boards, and digital illustrations using modern AI image generation tools through structured descriptive prompting.',
    workflows: [
      'Crafting clear subject, lighting, composition, and mood prompts',
      'Generating visual concepts and illustrations for web layouts',
      'Iterating on aspect ratios, color harmony, and visual consistency',
    ],
  },
  {
    id: 'ai-video-generation',
    title: 'AI Video Generation',
    subtitle: 'Motion concept generation and creative storytelling using AI video tools.',
    categoryLabel: 'AI Creative Tools / Workflows',
    focusArea: 'Generative Motion · Visual Storytelling',
    description:
      'Exploring AI-driven video generation tools to turn static visual concepts and text prompts into smooth short-form motion sequences and creative visual loops.',
    workflows: [
      'Image-to-video and text-to-video motion prompt direction',
      'Camera movement, pacing, and atmospheric scene exploration',
      'Combining generated clips into engaging creative presentations',
    ],
  },
  {
    id: 'ai-creative-workflows',
    title: 'AI-Assisted Creative Workflows',
    subtitle: 'Combining frontend web development with modern AI productivity and design tools.',
    categoryLabel: 'AI Creative Tools / Workflows',
    focusArea: 'Creative Workflow · Modern Web Craft',
    description:
      'Integrating AI tools responsibly into the learning and creative workflow—from rapid UI ideation and design reference exploration to code learning and layout iteration.',
    workflows: [
      'Using DESIGN.md design system references for consistent UI styling',
      'Accelerating frontend layout prototyping with structured prompts',
      'Blending human creativity with AI-assisted visual assets',
    ],
  },
];

/**
 * GENUINE_PROJECTS
 * To add a new genuine project in the future, add an entry to this array using the following template:
 * {
 *   id: 'proj-unique-id',
 *   title: 'Your Project Title',
 *   category: 'Frontend Development',
 *   statusLabel: 'Completed · 2026',
 *   description: 'Concise summary of what the project does and how you built it.',
 *   technologies: ['HTML', 'CSS', 'JavaScript'],
 *   techStack: 'HTML · CSS · JavaScript',
 *   highlights: [
 *     'Key feature or learning highlight 1',
 *     'Key feature or learning highlight 2',
 *   ],
 *   image: '/src/assets/images/your-project-preview.jpg',
 *   imageAlt: 'Screenshot of Your Project Title',
 *   githubUrl: 'https://github.com/dushyantbusa-gif/your-repo',
 *   liveDemoUrl: 'https://your-live-demo-url.example.com', // optional
 * }
 */
export const GENUINE_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-personal-portfolio',
    title: 'Personal Developer & AI Creative Portfolio',
    category: 'Frontend Development',
    statusLabel: 'Live Project · 2026',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'React Bits',
    ],
    techStack: 'HTML · CSS · JavaScript · React 19 · TypeScript · Tailwind CSS v4 · React Bits',
    description:
      'My personal developer portfolio and interactive resume website featuring a Linear and Vercel-inspired dark charcoal and lavender design system, accessible React Bits animations, and verified PDF resume preview and download.',
    highlights: [
      'Integrated React Bits SplitText, DecryptedText, SpotlightCard, TiltedCard, Magnet, and Aurora/Squares canvas backgrounds with prefers-reduced-motion compliance',
      'Responsive dark charcoal and lavender layout across mobile, tablet, and desktop viewports',
      'Built-in PDF Resume viewer, one-click Resume download, and direct mailto/phone contact workflows',
    ],
    image: '/src/assets/images/hero_frontend_developer_setup_1795845253020.jpg',
    imageAlt:
      'Preview of Dushyant Busa Personal Developer and AI Creative Portfolio website interface',
    githubUrl: 'https://github.com/dushyantbusa-gif',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'edu-bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Darshan University, Rajkot',
    period: 'Currently in 2nd Year · Expected Graduation: 2028',
    status: 'Pursuing (2nd Year)',
    scoreOrDetail: 'Expected Graduation: 2028',
    description:
      'Pursuing undergraduate degree in Computer Applications with a strong focus on foundational programming in C and Java, web development using HTML, CSS, and JavaScript, and problem-solving.',
    highlights: [
      'Core coursework in C Programming, Object-Oriented Programming with Java, and Web Technologies (HTML, CSS, JavaScript)',
      'Building practical foundations in software logic, data structures basics, and frontend web interfaces',
      'Actively exploring AI-assisted creative workflows alongside academic studies',
    ],
  },
  {
    id: 'edu-class-12',
    degree: 'Class XII (Higher Secondary Examination)',
    institution: 'Gujarat Higher Secondary Education Board',
    period: 'Completed in 2025',
    status: 'Completed · 2025',
    scoreOrDetail: '91.91 Percentile Rank',
    description:
      'Completed Class XII higher secondary education in 2025 with a 91.91 Percentile Rank.',
    highlights: [
      'Achieved 91.91 Percentile Rank in Class XII (2025)',
      'Developed strong analytical thinking and dedication to computer science studies',
    ],
  },
  {
    id: 'edu-class-10',
    degree: 'Class X (Secondary School Examination)',
    institution: 'Gujarat Secondary Education Board',
    period: 'Completed in 2023',
    status: 'Completed · 2023',
    scoreOrDetail: '88.61 Percentile Rank',
    description:
      'Completed Class X secondary school examination in 2023 with an 88.61 Percentile Rank.',
    highlights: [
      'Achieved 88.61 Percentile Rank in Class X (2023)',
      'Built strong academic fundamentals in mathematics, logic, and computer basics',
    ],
  },
];

export const DESIGN_MD_SPEC_TEXT = `# DESIGN.md — Linear & Vercel Dark Charcoal & Lavender Precision System
> Primary Design System Reference adapted from VoltAgent/awesome-design-md
> Configured for Dushyant Narendrabhai Busa (Frontend Developer | AI Creative Technologist)

## 1. Visual Theme & Atmosphere
- Aesthetic Direction: Linear & Vercel-inspired Dark Charcoal Precision with Lavender & Purple Accents
- Mood: Deep charcoal canvas (#08080C), crisp 1px structural borders (#232334), modern glassmorphism surfaces, and directional radial cursor spotlights.

## 2. Color Palette & Roles (60-30-10 Allocation)
- 60% Dominant Neutral Canvas:
  --bg-canvas: #08080C (Deep Charcoal Obsidian)
  --bg-surface: #0F0F16 (Dark Charcoal Slate)
- 30% Structural Surfaces & Typography:
  --bg-elevated: #161622 (Elevated Interactive Surface)
  --border-hairline: #232334 (1px Structural Divider)
  --text-primary: #FAFAFA | --text-secondary: #A1A1AA | --text-muted: #71717A
- 10% Lavender & Purple Focal Accent Budget:
  --accent-primary: #A78BFA (Electric Lavender)
  --accent-secondary: #8B5CF6 (Rich Purple)
  --spotlight-radial: rgba(167, 139, 250, 0.17)

## 3. Typography Rules (2+1 Font System)
- Display & Body Sans: 'Plus Jakarta Sans', weights 400 / 500 / 600 / 700
- Technical Monospace: 'JetBrains Mono', tabular-nums enforced on all academic percentiles & dates

## 4. Preserved React Bits Component Architecture
- SplitText & DecryptedText: Hero typographic spring reveals & cryptographic hover decoding
- SpotlightCard & TiltedCard: Radial lavender cursor illumination + 3D perspective matrix transforms
- Magnet: Proximity cursor attraction wrapper for primary CTAs
- AnimatedList: Layout-animated Education timeline
- InteractiveBackground: Switchable GPU Canvas (Aurora Mesh <-> Interactive Squares)`;
