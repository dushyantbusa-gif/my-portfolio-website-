/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Copy,
  Check,
  Sliders,
  RotateCcw,
  Layers,
  FileText,
  Download,
  X,
  Sparkles,
  Grid,
  Code2,
  GraduationCap,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Menu,
  Eye,
  Globe,
  Clock,
  FolderArchive,
} from 'lucide-react';
import { SplitText } from './components/react-bits/SplitText';
import { DecryptedText } from './components/react-bits/DecryptedText';
import { SpotlightCard } from './components/react-bits/SpotlightCard';
import { Magnet } from './components/react-bits/Magnet';
import { AnimatedList } from './components/react-bits/AnimatedList';
import {
  InteractiveBackground,
  BackgroundMode,
} from './components/react-bits/InteractiveBackground';
import {
  PERSONAL_INFO,
  RESUME_PDF_PATH,
  RESUME_DOWNLOAD_FILENAME,
  HERO_IMAGE,
  HERO_HIGHLIGHTS,
  TECHNICAL_SKILLS,
  RELEVANT_STRENGTHS,
  PERSONAL_INTERESTS,
  LANGUAGES_SPOKEN,
  AI_CREATIVE_SKILLS,
  GENUINE_PROJECTS,
  EDUCATION_TIMELINE,
  DESIGN_MD_SPEC_TEXT,
} from './data/portfolioData';

interface ResilientImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  title,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161622] via-[#0F0F16] to-[#08080C] p-6 text-center ${className}`}
      >
        <Layers className="h-8 w-8 text-[#A78BFA] mb-2 opacity-80" />
        <span className="text-xs font-mono text-[#A1A1AA]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export default function App() {
  // React Bits live configuration state
  const [bgMode, setBgMode] = useState<BackgroundMode>('aurora');
  const [spotlightRadius, setSpotlightRadius] = useState<number>(360);
  const [maxTilt, setMaxTilt] = useState<number>(5);
  const [magnetStrength, setMagnetStrength] = useState<number>(0.26);
  const [textReplayKey, setTextReplayKey] = useState<number>(0);
  const [showMotionControls, setShowMotionControls] = useState<boolean>(false);

  // Mobile navigation drawer
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Technical skills filter
  const [skillFilter, setSkillFilter] = useState<
    'all' | 'Web Development' | 'Programming Languages'
  >('all');

  // Modals: 'closed' | 'resume' | 'design-md'
  const [inspectorModalTab, setInspectorModalTab] = useState<
    'closed' | 'resume' | 'design-md'
  >('closed');

  // Clipboard & Contact state (functional mailto/tel + clipboard, no fake submission messages)
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: 'Frontend Developer / Internship Opportunity',
    message: '',
  });

  // Clear any legacy placeholder projects stored in localStorage from earlier builds
  useEffect(() => {
    try {
      window.localStorage.removeItem('dushyant_busa_portfolio_projects_v1');
    } catch {
      // ignore storage errors
    }
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectorModalTab('closed');
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyText = (value: string, label: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedLabel(label);
    window.setTimeout(() => setCopiedLabel(null), 2400);
  };

  const filteredSkills =
    skillFilter === 'all'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === skillFilter);

  const buildMailtoHref = () => {
    const cleanName = contactForm.name.trim() || 'Website Visitor';
    const cleanEmail = contactForm.email.trim();
    const cleanSubject =
      contactForm.subject.trim() || 'Frontend Developer / Internship Inquiry';
    const bodyLines = [
      `Hello Dushyant,`,
      ``,
      contactForm.message.trim() ||
        `I reviewed your portfolio and resume and would like to connect.`,
      ``,
      `---`,
      `Sender Name: ${cleanName}`,
      cleanEmail ? `Sender Email: ${cleanEmail}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `${cleanSubject} — ${cleanName}`
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleCopyFormattedInquiry = () => {
    const cleanName = contactForm.name.trim() || 'Website Visitor';
    const cleanEmail = contactForm.email.trim() || 'Not provided';
    const formatted = `To: ${PERSONAL_INFO.email}\nSubject: ${contactForm.subject}\nFrom: ${cleanName} (${cleanEmail})\n\n${
      contactForm.message.trim() || 'Hello Dushyant, I would like to connect.'
    }`;
    handleCopyText(formatted, 'formatted inquiry message');
  };

  return (
    <div className="relative min-h-screen bg-[#08080C] text-[#FAFAFA] selection:bg-[#A78BFA]/30 selection:text-white overflow-x-clip lg:overflow-x-hidden">
      {/* React Bits Switchable GPU Canvas Backdrop */}
      <InteractiveBackground mode={bgMode} />

      {/* Copy feedback toast */}
      {copiedLabel && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#161622] border border-[#3B3654] px-4 py-2.5 text-xs font-mono text-[#FAFAFA] shadow-2xl max-w-[90vw]"
        >
          <Check className="h-3.5 w-3.5 text-[#A78BFA] shrink-0" />
          <span className="truncate">Copied {copiedLabel} to clipboard</span>
        </div>
      )}

      {/* STRICT 3-ZONE TOP BAR CONTRACT + MOBILE MENU TOGGLE */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#232334] bg-[#08080C]/80 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-base font-bold tracking-tight text-[#FAFAFA] hover:text-[#A78BFA] transition-colors whitespace-nowrap shrink-0"
          >
            Dushyant Busa
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A1A1AA]"
          >
            <a
              href="#about"
              className="hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#skills"
              className="hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
            >
              Skills
            </a>
            <a
              href="#ai-creative"
              className="hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
            >
              AI Creative
            </a>
            <a
              href="#projects"
              className="hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#education"
              className="hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
            >
              Education
            </a>
            <a
              href="#contact"
              className="hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Primary Resume CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-3.5 sm:px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden rounded-lg bg-[#161622] border border-[#232334] p-2 text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#232334] bg-[#0F0F16]/95 backdrop-blur-lg px-4 sm:px-6 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#A1A1AA]">
              {[
                { href: '#about', label: 'About Me' },
                { href: '#skills', label: 'Technical Skills' },
                { href: '#ai-creative', label: 'AI Creative Skills' },
                { href: '#projects', label: 'My Projects' },
                { href: '#education', label: 'Education' },
                { href: '#experience', label: 'Experience' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 hover:bg-[#161622] hover:text-[#FAFAFA] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-left text-[#A78BFA] hover:bg-[#161622] transition-colors"
              >
                Preview PDF Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =====================================================================
            SECTION 1: HOME / HERO
            ===================================================================== */}
        <section className="pt-10 pb-14 lg:pt-20 lg:pb-24 border-b border-[#232334]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Name, Title, Intro, CTAs & React Bits Canvas Switcher */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Unboxed metadata kicker with React Bits DecryptedText */}
                <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-mono text-[#A1A1AA]">
                  <DecryptedText
                    text="FRONTEND DEVELOPER | AI CREATIVE TECHNOLOGIST"
                    triggerKey={textReplayKey}
                    className="text-[#A78BFA] font-medium"
                  />
                  <span aria-hidden="true" className="text-[#71717A]">
                    ·
                  </span>
                  <span>RAJKOT, GUJARAT, INDIA</span>
                </div>

                {/* Full Name & Headline with React Bits SplitText */}
                <h1 className="text-[clamp(2rem,4vw,3.65rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[#FAFAFA] text-balance mb-4">
                  <SplitText
                    text="Dushyant Narendrabhai Busa"
                    replayKey={textReplayKey}
                    stagger={0.05}
                  />
                </h1>

                <p className="text-base sm:text-lg font-medium text-[#C4B5FD] mb-4">
                  BCA Student at Darshan University · Building Clean Web Interfaces &amp; Exploring
                  AI-Assisted Creative Workflows
                </p>

                <p className="max-w-2xl text-[15px] sm:text-base leading-[1.68] text-[#A1A1AA] mb-8">
                  {PERSONAL_INFO.profileSummary} Currently in my 2nd year of Bachelor of Computer
                  Applications (Expected Graduation: 2028), combining foundational programming in{' '}
                  <span className="text-[#FAFAFA]">HTML, CSS, JavaScript, C, and Java</span> with
                  modern{' '}
                  <span className="text-[#FAFAFA]">
                    AI image and video generation creative workflows
                  </span>
                  .
                </p>
              </div>

              {/* Primary CTAs wrapped in React Bits Magnet + Quiet Canvas Switcher */}
              <div className="space-y-6 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <Magnet strength={magnetStrength}>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Contact Me</span>
                    </a>
                  </Magnet>

                  <Magnet strength={magnetStrength * 0.85}>
                    <a
                      href={RESUME_PDF_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (window.innerWidth >= 1024) {
                          e.preventDefault();
                          setInspectorModalTab('resume');
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Eye className="h-4 w-4 text-[#A78BFA]" />
                      <span>View Resume</span>
                    </a>
                  </Magnet>

                  <Magnet strength={magnetStrength * 0.85}>
                    <a
                      href={RESUME_PDF_PATH}
                      download={RESUME_DOWNLOAD_FILENAME}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F0F16] border border-[#232334] hover:border-[#3B3654] px-4 py-2.5 text-sm font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="h-4 w-4 text-[#A78BFA]" />
                      <span>Download PDF</span>
                    </a>
                  </Magnet>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F0F16] border border-[#232334] hover:border-[#A78BFA] px-3.5 py-2.5 text-xs font-mono text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F0F16] border border-[#232334] hover:border-[#A78BFA] px-3.5 py-2.5 text-xs font-mono text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                  </a>
                </div>

                {/* Hero Workspace Toolbar: React Bits Canvas Background Mode Switcher (Desktop Only) */}
                <div className="hidden lg:flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#232334]">
                  <div className="text-xs text-[#71717A] font-mono">
                    <span>Interactive Backdrop</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span className="text-[#A1A1AA]">
                      {bgMode === 'aurora' ? 'Lavender Aurora Flow' : 'Interactive Precision Grid'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg bg-[#161622] p-1 border border-[#232334]">
                    <button
                      type="button"
                      onClick={() => setBgMode('aurora')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        bgMode === 'aurora'
                          ? 'bg-[#232334] text-[#FAFAFA]'
                          : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                      }`}
                    >
                      <Sparkles className="h-3 w-3 text-[#A78BFA]" />
                      <span>Aurora</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBgMode('squares')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        bgMode === 'squares'
                          ? 'bg-[#232334] text-[#FAFAFA]'
                          : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                      }`}
                    >
                      <Grid className="h-3 w-3 text-[#A78BFA]" />
                      <span>Interactive Squares</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Developer-Themed Visual in React Bits SpotlightCard + TiltedCard */}
            <div className="lg:col-span-5 flex">
              <SpotlightCard
                spotlightRadius={spotlightRadius}
                maxTilt={maxTilt}
                onClick={() => {
                  if (window.innerWidth >= 1024) {
                    setInspectorModalTab('resume');
                  }
                }}
                className="w-full flex flex-col justify-between p-5 sm:p-6 lg:cursor-pointer group"
              >
                <div className="relative overflow-hidden rounded-xl border border-[#232334] bg-[#08080C] aspect-16/10 lg:aspect-auto lg:h-60 mb-5">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Dark-mode frontend developer workspace showing clean HTML, CSS, and JavaScript code alongside a live lavender web UI preview"
                    title="Dushyant Busa — Frontend Developer Workspace"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-[#FAFAFA]">
                    <span>Frontend Development · BCA (2nd Year)</span>
                    <span className="text-[#A78BFA] group-hover:translate-x-0.5 transition-transform">
                      Open Resume →
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-mono text-[#71717A]">
                    <span>Darshan University, Rajkot</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>Expected Graduation: 2028</span>
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-[#FAFAFA]">
                    Career Objective &amp; Developer Profile
                  </h2>
                  <p className="text-xs leading-relaxed text-[#A1A1AA]">
                    “{PERSONAL_INFO.careerObjective}”
                  </p>
                  <div className="pt-3 border-t border-[#232334] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#A1A1AA]">
                    <span>HTML · CSS · JS · C · Java</span>
                    <span className="text-[#A78BFA]">Fresher Profile</span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Full-Width 4-Column Academic & Profile Highlights Below Hero Split */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#232334] border border-[#232334] rounded-2xl overflow-hidden">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="bg-[#0F0F16] p-6 flex flex-col justify-between">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight text-[#FAFAFA] mb-1">
                    {item.value}
                  </div>
                  <div className="text-sm font-semibold text-[#A78BFA] mb-1.5">{item.label}</div>
                </div>
                <p className="text-xs leading-relaxed text-[#71717A]">{item.context}</p>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================================
            SECTION 2: ABOUT ME
            ===================================================================== */}
        <section id="about" className="py-14 lg:py-24 border-b border-[#232334]">
          <div className="mb-10">
            <div className="text-xs font-mono text-[#A78BFA] mb-2">01. About Me</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] text-balance">
              BCA Student Passionate About Frontend Development &amp; AI Creativity
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Bio & Career Objective Card */}
            <SpotlightCard
              spotlightRadius={spotlightRadius}
              maxTilt={maxTilt}
              className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="text-xs font-mono text-[#71717A]">
                  <span>PROFILE &amp; CAREER OBJECTIVE</span>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span className="text-[#A78BFA]">DARSHAN UNIVERSITY</span>
                </div>

                <h3 className="text-xl font-bold text-[#FAFAFA]">
                  Hello, I’m Dushyant Narendrabhai Busa
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                  I am a 2nd-year{' '}
                  <span className="text-[#FAFAFA] font-medium">
                    Bachelor of Computer Applications (BCA)
                  </span>{' '}
                  student at <span className="text-[#FAFAFA] font-medium">Darshan University</span>{' '}
                  in Rajkot, Gujarat, India (Expected Graduation: 2028). I have built a strong
                  foundation in programming with <span className="text-[#FAFAFA]">C and Java</span>{' '}
                  alongside modern web development using{' '}
                  <span className="text-[#FAFAFA]">HTML, CSS, and JavaScript</span>.
                </p>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                  Beyond writing clean frontend code, I actively explore{' '}
                  <span className="text-[#FAFAFA]">
                    AI image generation, AI video generation, and AI-assisted creative workflows
                  </span>{' '}
                  to combine structured web interfaces with compelling visual media. I am currently
                  seeking my first opportunity as a fresher where I can apply my practical skills,
                  contribute to a team, and continue learning every day.
                </p>
              </div>

              {/* Relevant Skills from Resume */}
              <div className="pt-5 border-t border-[#232334]">
                <div className="text-xs font-mono text-[#71717A] mb-3">
                  CORE STRENGTHS FROM RESUME
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#A1A1AA]">
                  {RELEVANT_STRENGTHS.map((strength, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#A78BFA] tabular-nums mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>

            {/* Languages, Interests & Quick Details Card */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <SpotlightCard
                spotlightRadius={spotlightRadius}
                enableTilt={false}
                className="p-6 flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#71717A] mb-4">
                    <span>LANGUAGES SPOKEN</span>
                    <Globe className="h-4 w-4 text-[#A78BFA]" />
                  </div>
                  <div className="space-y-3">
                    {LANGUAGES_SPOKEN.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex items-center justify-between rounded-xl bg-[#161622] border border-[#232334] px-4 py-2.5 text-sm"
                      >
                        <span className="font-semibold text-[#FAFAFA]">{lang.name}</span>
                        <span className="text-xs font-mono text-[#A78BFA]">{lang.proficiency}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#232334]">
                  <div className="text-xs font-mono text-[#71717A] mb-3">
                    INTERESTS &amp; FOCUS AREAS
                  </div>
                  <div className="flex flex-wrap items-center gap-y-2 text-xs sm:text-sm text-[#FAFAFA]">
                    {PERSONAL_INTERESTS.map((interest, idx) => (
                      <React.Fragment key={interest}>
                        <span>{interest}</span>
                        {idx < PERSONAL_INTERESTS.length - 1 && (
                          <span aria-hidden="true" className="mx-2.5 text-[#A78BFA]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 3: TECHNICAL SKILLS (No Fake Percentages)
            ===================================================================== */}
        <section id="skills" className="py-14 lg:py-24 border-b border-[#232334]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-mono text-[#A78BFA] mb-2">02. Technical Skills</div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] text-balance">
                Foundational Web Development &amp; Programming Languages
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
                Core technical skills from my BCA curriculum and hands-on practice—presented clearly
                without arbitrary percentage bars.
              </p>
            </div>

            {/* Interactive Skill Filter Buttons (Desktop Only) */}
            <div
              role="tablist"
              aria-label="Filter technical skills"
              className="hidden lg:flex flex-wrap items-center gap-1 rounded-xl bg-[#161622] p-1 border border-[#232334]"
            >
              {[
                { id: 'all', label: 'All Skills (5)' },
                { id: 'Web Development', label: 'Web Development' },
                { id: 'Programming Languages', label: 'Programming (C & Java)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === tab.id}
                  onClick={() => setSkillFilter(tab.id as typeof skillFilter)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    skillFilter === tab.id
                      ? 'bg-[#232334] text-[#FAFAFA]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill, index) => (
              <SpotlightCard
                key={skill.id}
                spotlightRadius={spotlightRadius}
                maxTilt={maxTilt}
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#71717A] mb-3">
                    <span>
                      0{index + 1}. {skill.category}
                    </span>
                    <Code2 className="h-4 w-4 text-[#A78BFA]" />
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-[#FAFAFA] mb-2">
                    {skill.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#A1A1AA] mb-5">{skill.summary}</p>

                  <div className="space-y-2 mb-5">
                    <div className="text-[11px] font-mono text-[#71717A]">KEY CONCEPTS</div>
                    <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                      {skill.keyTopics.map((topic) => (
                        <li key={topic} className="flex items-center gap-2">
                          <span className="text-[#A78BFA]">·</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl bg-[#08080C] border border-[#232334] p-3.5">
                  <pre className="text-[11px] font-mono text-[#C4B5FD] whitespace-pre-wrap break-words lg:whitespace-pre lg:overflow-x-auto leading-relaxed">
                    <code>{skill.codePreview}</code>
                  </pre>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* =====================================================================
            SECTION 4: AI CREATIVE SKILLS
            ===================================================================== */}
        <section id="ai-creative" className="py-14 lg:py-24 border-b border-[#232334]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-mono text-[#A78BFA] mb-2">03. AI Creative Skills</div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] text-balance">
                AI Image Generation, Video Generation &amp; Creative Workflows
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
                Exploring generative visual tools to craft concept imagery, motion sequences, and
                modern AI-assisted frontend design workflows.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowMotionControls((prev) => !prev)}
              className="hidden lg:inline-flex items-center gap-2 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-4 py-2 text-xs font-mono text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sliders className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>{showMotionControls ? 'Hide Interactive Motion Tuner' : 'Tune Card Motion'}</span>
            </button>
          </div>

          {/* Optional Interactive React Bits Motion & Spotlight Customizer Drawer (Desktop Only) */}
          {showMotionControls && (
            <div className="hidden lg:block mb-8 rounded-2xl bg-[#0F0F16] border border-[#3B3654] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-[#232334]">
                <div>
                  <h3 className="text-sm font-semibold text-[#FAFAFA]">
                    React Bits Interactive Card &amp; Text Motion Controls
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">
                    Adjust the radial lavender spotlight radius, 3D tilt angle, and replay the
                    SplitText / DecryptedText animations across the site.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTextReplayKey((k) => k + 1)}
                    className="rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    Replay Text Animations
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSpotlightRadius(360);
                      setMaxTilt(5);
                      setMagnetStrength(0.26);
                      setTextReplayKey((k) => k + 1);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#161622] border border-[#232334] px-3 py-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#FAFAFA] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <label htmlFor="ai-spotlight-slider" className="text-[#A1A1AA]">
                      Spotlight Radius
                    </label>
                    <span className="text-[#FAFAFA] tabular-nums">{spotlightRadius}px</span>
                  </div>
                  <input
                    id="ai-spotlight-slider"
                    type="range"
                    min={180}
                    max={520}
                    step={20}
                    value={spotlightRadius}
                    onChange={(e) => setSpotlightRadius(Number(e.target.value))}
                    className="w-full accent-[#A78BFA] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <label htmlFor="ai-tilt-slider" className="text-[#A1A1AA]">
                      3D Tilt Angle
                    </label>
                    <span className="text-[#FAFAFA] tabular-nums">{maxTilt}°</span>
                  </div>
                  <input
                    id="ai-tilt-slider"
                    type="range"
                    min={0}
                    max={14}
                    step={1}
                    value={maxTilt}
                    onChange={(e) => setMaxTilt(Number(e.target.value))}
                    className="w-full accent-[#A78BFA] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <label htmlFor="ai-magnet-slider" className="text-[#A1A1AA]">
                      Magnet Pull Strength
                    </label>
                    <span className="text-[#FAFAFA] tabular-nums">
                      {Math.round(magnetStrength * 100)}%
                    </span>
                  </div>
                  <input
                    id="ai-magnet-slider"
                    type="range"
                    min={0.1}
                    max={0.5}
                    step={0.04}
                    value={magnetStrength}
                    onChange={(e) => setMagnetStrength(Number(e.target.value))}
                    className="w-full accent-[#A78BFA] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Core AI Creative Capabilities Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {AI_CREATIVE_SKILLS.map((item, index) => (
              <SpotlightCard
                key={item.id}
                spotlightRadius={spotlightRadius}
                maxTilt={maxTilt}
                className="group p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#A78BFA] mb-3">
                    <span>
                      0{index + 1}. {item.focusArea}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#A78BFA]" />
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-[#FAFAFA] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#C4B5FD] mb-3">{item.subtitle}</p>
                  <p className="text-sm leading-relaxed text-[#A1A1AA] mb-5">{item.description}</p>
                </div>

                <div className="pt-4 border-t border-[#232334] space-y-2">
                  <div className="text-[11px] font-mono text-[#71717A]">CREATIVE WORKFLOW</div>
                  <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                    {item.workflows.map((wf, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#A78BFA]">·</span>
                        <span>{wf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* =====================================================================
            SECTION 5: MY PROJECTS (Genuine Only + "New Projects Coming Soon.")
            ===================================================================== */}
        <section id="projects" className="py-14 lg:py-24 border-b border-[#232334]">
          <div className="mb-10">
            <div className="text-xs font-mono text-[#A78BFA] mb-2">04. My Projects</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] text-balance">
              Featured Work &amp; Upcoming Development
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
              Showcasing only genuine work built as part of my frontend and web development journey.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Genuine Project Card */}
            {GENUINE_PROJECTS.map((project) => (
              <SpotlightCard
                key={project.id}
                spotlightRadius={spotlightRadius}
                maxTilt={maxTilt}
                className="lg:col-span-7 group p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#71717A] mb-3">
                    <span>
                      {project.category} · {project.statusLabel}
                    </span>
                    <span className="text-[#A78BFA]">Genuine Project</span>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-[#232334] bg-[#08080C] aspect-16/9 mb-5">
                    <ResilientImage
                      src={project.image}
                      alt={project.title}
                      title={project.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F16] via-transparent to-transparent opacity-65" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A1A1AA] mb-4">
                    {project.description}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-[#A1A1AA] mb-5">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-[#A78BFA]">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#232334] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#C4B5FD]">{project.techStack}</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-3.5 py-1.5 text-xs font-mono text-[#FAFAFA] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setInspectorModalTab('design-md')}
                      className="hidden lg:inline-flex items-center gap-1.5 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-3.5 py-1.5 text-xs font-mono text-[#FAFAFA] transition-colors cursor-pointer"
                    >
                      <span>Inspect DESIGN.md</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            ))}

            {/* Clean "New Projects Coming Soon." Card */}
            <SpotlightCard
              spotlightRadius={spotlightRadius}
              enableTilt={false}
              className="lg:col-span-5 p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#161622]/60 to-[#0F0F16]/90"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#161622] border border-[#3B3654] text-[#A78BFA]">
                <Clock className="h-5 w-5" />
              </div>

              <div className="text-xs font-mono text-[#A78BFA] mb-2">
                UPCOMING PORTFOLIO BUILDS
              </div>

              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA] mb-3">
                New Projects Coming Soon.
              </h3>

              <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA] mb-5">
                I am currently building additional frontend web development projects using HTML,
                CSS, and JavaScript alongside C and Java programming exercises as part of my BCA
                studies at Darshan University.
              </p>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-6 inline-flex items-center gap-1.5 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-4 py-2 text-xs font-mono text-[#FAFAFA] transition-colors"
              >
                <span>Follow on GitHub (@dushyantbusa-gif)</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
              </a>

              <div className="w-full pt-4 border-t border-[#232334] text-xs font-mono text-[#71717A]">
                Only genuine, completed projects are published here.
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* =====================================================================
            SECTION 6: EDUCATION (React Bits AnimatedList)
            ===================================================================== */}
        <section id="education" className="py-14 lg:py-24 border-b border-[#232334]">
          <div className="mb-10">
            <div className="text-xs font-mono text-[#A78BFA] mb-2">05. Education</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] text-balance">
              Academic Journey &amp; Qualifications
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#A1A1AA]">
              Verified academic milestones from Darshan University and Gujarat Secondary &amp;
              Higher Secondary Education Board.
            </p>
          </div>

          <AnimatedList
            items={EDUCATION_TIMELINE}
            keyExtractor={(item) => item.id}
            renderItem={(item) => (
              <SpotlightCard
                spotlightRadius={spotlightRadius}
                enableTilt={false}
                className="p-6 sm:p-7"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#71717A] mb-1.5">
                      <GraduationCap className="h-4 w-4 text-[#A78BFA]" />
                      <span className="text-[#A78BFA] font-medium">{item.institution}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.period}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#FAFAFA]">{item.degree}</h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs sm:text-sm font-mono font-semibold tabular-nums text-[#C4B5FD]">
                      {item.scoreOrDetail}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">{item.description}</p>

                <ul className="mt-4 pt-4 border-t border-[#232334] space-y-2 text-xs sm:text-sm text-[#A1A1AA]">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#A78BFA] tabular-nums mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            )}
          />
        </section>

        {/* =====================================================================
            SECTION 7: EXPERIENCE (Authentic Fresher Profile) &
            SECTION 9: DOWNLOAD RESUME FEATURED CARD
            ===================================================================== */}
        <section id="experience" className="py-14 lg:py-24 border-b border-[#232334]">
          <div className="mb-10">
            <div className="text-xs font-mono text-[#A78BFA] mb-2">
              06. Experience &amp; Official Resume
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] text-balance">
              Fresher — Ready for Entry-Level Frontend &amp; Web Opportunities
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Fresher Experience Card */}
            <SpotlightCard
              spotlightRadius={spotlightRadius}
              maxTilt={maxTilt}
              className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#71717A]">
                  <Briefcase className="h-4 w-4 text-[#A78BFA]" />
                  <span className="text-[#A78BFA] font-medium">CURRENT STATUS: FRESHER</span>
                  <span aria-hidden="true">·</span>
                  <span>OPEN TO INTERNSHIPS &amp; ENTRY-LEVEL ROLES</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#FAFAFA]">
                  Fresher — Seeking First Professional Opportunity
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                  I am a fresher currently seeking a first opportunity to gain professional
                  experience, apply my foundational programming and web development knowledge,
                  improve my practical skills, and contribute to a collaborative engineering or
                  creative team while continuing to learn and grow.
                </p>

                <div className="pt-4 border-t border-[#232334] space-y-2.5">
                  <div className="text-xs font-mono text-[#71717A]">WHAT I BRING TO A TEAM</div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#A1A1AA]">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#A78BFA]">·</span>
                      <span>
                        Solid foundation in HTML, CSS, and JavaScript for clean, responsive web
                        interfaces
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#A78BFA]">·</span>
                      <span>
                        Structured programming fundamentals in C and Java from my BCA degree at
                        Darshan University
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#A78BFA]">·</span>
                      <span>
                        Hands-on curiosity for AI image generation, AI video generation, and modern
                        creative workflows
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#232334] flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                >
                  <span>Discuss an Opportunity</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="text-xs font-mono text-[#71717A]">
                  Location: Rajkot, Gujarat, India
                </span>
              </div>
            </SpotlightCard>

            {/* Section 9: Prominent Download Official PDF Resume Card */}
            <SpotlightCard
              spotlightRadius={spotlightRadius}
              maxTilt={maxTilt}
              className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-[#161622]/90 to-[#0F0F16]/90"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#A78BFA]">
                  <span>OFFICIAL RESUME (PDF)</span>
                  <FileText className="h-4 w-4" />
                </div>

                <h3 className="text-xl font-bold text-[#FAFAFA]">
                  Download Dushyant Busa’s Resume
                </h3>

                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  Access my verified one-page PDF Resume containing my complete education history at
                  Darshan University, Class XII &amp; X percentile ranks, technical skills, and
                  contact details.
                </p>

                <div className="rounded-xl bg-[#08080C] border border-[#232334] p-4 space-y-1.5 text-xs font-mono">
                  <div className="text-[#FAFAFA] font-semibold">
                    Dushyant Narendrabhai Busa — Resume.pdf
                  </div>
                  <div className="text-[#71717A]">
                    BCA (2nd Year) · Darshan University · Rajkot, Gujarat
                  </div>
                  <div className="text-[#A78BFA] break-all">
                    9510329185 · dusyantbusa@gmail.com
                  </div>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <Magnet strength={magnetStrength} className="w-full">
                  <a
                    href={RESUME_PDF_PATH}
                    download={RESUME_DOWNLOAD_FILENAME}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </Magnet>

                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (window.innerWidth >= 1024) {
                      e.preventDefault();
                      setInspectorModalTab('resume');
                    }
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-5 py-2.5 text-xs font-mono text-[#FAFAFA] transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-[#A78BFA]" />
                  <span>Preview PDF Resume in Browser</span>
                </a>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* =====================================================================
            SECTION 8: FUNCTIONAL CONTACT (Direct Mailto, Tel & Clipboard — Zero Fake Messages)
            ===================================================================== */}
        <section id="contact" className="py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs font-mono text-[#A78BFA] mb-2">07. Contact</div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA] text-balance">
                  Get in Touch With Dushyant Busa
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  Reach out directly via email or phone call for entry-level frontend developer
                  opportunities, web development internships, or collaborative projects.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {/* Direct Email Card with Mailto & Copy Buttons */}
                <div className="rounded-xl bg-[#0F0F16] border border-[#232334] p-4 space-y-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 text-[#A78BFA] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-[#71717A]">Email Address</div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-xs sm:text-sm font-mono text-[#FAFAFA] hover:text-[#A78BFA] break-all block"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyText(PERSONAL_INFO.email, PERSONAL_INFO.email)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-3 py-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </button>
                  </div>
                </div>

                {/* Direct Phone Card with Call & Copy Buttons */}
                <div className="rounded-xl bg-[#0F0F16] border border-[#232334] p-4 space-y-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone className="h-4 w-4 text-[#A78BFA] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-[#71717A]">Phone Number</div>
                      <a
                        href={`tel:+91${PERSONAL_INFO.phone}`}
                        className="text-xs sm:text-sm font-mono tabular-nums text-[#FAFAFA] hover:text-[#A78BFA] block"
                      >
                        +91 {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={`tel:+91${PERSONAL_INFO.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Phone</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyText(PERSONAL_INFO.phone, PERSONAL_INFO.phone)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-3 py-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Number</span>
                    </button>
                  </div>
                </div>

                {/* GitHub Profile Card */}
                <div className="rounded-xl bg-[#0F0F16] border border-[#232334] p-4 space-y-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Code2 className="h-4 w-4 text-[#A78BFA] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-[#71717A]">GitHub Profile</div>
                      <a
                        href={PERSONAL_INFO.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm font-mono text-[#FAFAFA] hover:text-[#A78BFA] break-all block"
                      >
                        {PERSONAL_INFO.githubHandle}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <span>Open GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyText(PERSONAL_INFO.github, 'GitHub URL')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-3 py-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </button>
                  </div>
                </div>

                {/* LinkedIn Profile Card */}
                <div className="rounded-xl bg-[#0F0F16] border border-[#232334] p-4 space-y-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Globe className="h-4 w-4 text-[#A78BFA] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-[#71717A]">LinkedIn Profile</div>
                      <a
                        href={PERSONAL_INFO.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm font-mono text-[#FAFAFA] hover:text-[#A78BFA] break-all block"
                      >
                        {PERSONAL_INFO.linkedinHandle}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <span>Open LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyText(PERSONAL_INFO.linkedin, 'LinkedIn URL')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-3 py-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </button>
                  </div>
                </div>

                {/* Location Card */}
                <div className="flex items-center justify-between rounded-xl bg-[#0F0F16] border border-[#232334] px-4 py-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <MapPin className="h-4 w-4 text-[#A78BFA] shrink-0" />
                    <div>
                      <div className="text-[11px] font-mono text-[#71717A]">Location</div>
                      <div className="text-xs sm:text-sm font-mono text-[#FAFAFA]">
                        {PERSONAL_INFO.location}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyText(PERSONAL_INFO.location, PERSONAL_INFO.location)}
                    className="rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-3 py-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors shrink-0 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Functional Email Composer (Opens Real Email Client or Copies Formatted Draft) */}
            <div className="lg:col-span-7">
              <SpotlightCard
                spotlightRadius={spotlightRadius}
                enableTilt={false}
                className="p-6 sm:p-8"
              >
                <div className="mb-5 pb-4 border-b border-[#232334]">
                  <div className="text-xs font-mono text-[#A78BFA] mb-1">
                    DIRECT EMAIL COMPOSER
                  </div>
                  <h3 className="text-lg font-bold text-[#FAFAFA]">
                    Draft an Email to {PERSONAL_INFO.email}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    Fill in your details below and click{' '}
                    <span className="text-[#FAFAFA]">Open in Email App</span> to launch your default
                    mail client with your message pre-filled, or copy the formatted message directly.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono text-[#A1A1AA] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your Name"
                        className="w-full rounded-lg bg-[#161622] border border-[#232334] focus:border-[#A78BFA] focus:outline-none px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#71717A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono text-[#A1A1AA] mb-2"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-lg bg-[#161622] border border-[#232334] focus:border-[#A78BFA] focus:outline-none px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#71717A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono text-[#A1A1AA] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      className="w-full rounded-lg bg-[#161622] border border-[#232334] focus:border-[#A78BFA] focus:outline-none px-3.5 py-2.5 text-sm text-[#FAFAFA]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono text-[#A1A1AA] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Hello Dushyant, I would like to connect regarding an entry-level frontend role or internship..."
                      className="w-full rounded-lg bg-[#161622] border border-[#232334] focus:border-[#A78BFA] focus:outline-none px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#71717A] overflow-hidden resize-none lg:overflow-auto lg:resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyFormattedInquiry}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-4 py-2.5 text-xs font-mono text-[#FAFAFA] transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5 text-[#A78BFA]" />
                      <span>Copy Formatted Message</span>
                    </button>

                    <Magnet strength={magnetStrength}>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Open in Email App</span>
                      </a>
                    </Magnet>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET ARCHITECTURAL FOOTER */}
      <footer className="relative z-10 border-t border-[#232334] bg-[#08080C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <div className="text-center sm:text-left">
            <span className="text-[#FAFAFA] font-medium">{PERSONAL_INFO.fullName}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{PERSONAL_INFO.professionalTitle}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{PERSONAL_INFO.location}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (window.innerWidth >= 1024) {
                  e.preventDefault();
                  setInspectorModalTab('resume');
                }
              }}
              className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              Preview Resume
            </a>
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              className="text-[#A78BFA] hover:text-[#C4B5FD] transition-colors"
            >
              Download Resume (PDF)
            </a>
            <a
              href="/Dushyant_Busa_Portfolio_Source.zip"
              download="Dushyant_Busa_Portfolio_Source.zip"
              className="inline-flex items-center gap-1 hover:text-[#FAFAFA] transition-colors"
            >
              <FolderArchive className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>Source ZIP</span>
            </a>
            <button
              type="button"
              onClick={() => setInspectorModalTab('design-md')}
              className="hidden lg:inline hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              DESIGN.md
            </button>
            <a href="#top" className="hidden lg:inline hover:text-[#FAFAFA] transition-colors">
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          MODAL: OFFICIAL UPLOADED PDF RESUME VIEWER & /DESIGN.MD INSPECTOR (Desktop lg+)
          ===================================================================== */}
      {inspectorModalTab !== 'closed' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Resume and DESIGN.md Specification Viewer"
          className="hidden lg:flex fixed inset-0 z-50 items-center justify-center bg-black/80 backdrop-blur-md p-6 overflow-y-auto"
          onClick={() => setInspectorModalTab('closed')}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-2xl bg-[#0F0F16] border border-[#3B3654] p-8 shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#232334]">
              <div className="flex items-center gap-1 rounded-xl bg-[#161622] p-1 border border-[#232334]">
                <button
                  type="button"
                  onClick={() => setInspectorModalTab('resume')}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    inspectorModalTab === 'resume'
                      ? 'bg-[#232334] text-[#FAFAFA]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  Official Resume (PDF)
                </button>
                <button
                  type="button"
                  onClick={() => setInspectorModalTab('design-md')}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    inspectorModalTab === 'design-md'
                      ? 'bg-[#232334] text-[#FAFAFA]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  /DESIGN.md Specification
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {inspectorModalTab === 'design-md' ? (
                  <button
                    type="button"
                    onClick={() => handleCopyText(DESIGN_MD_SPEC_TEXT, 'root /DESIGN.md')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy DESIGN.md</span>
                  </button>
                ) : (
                  <>
                    <a
                      href={RESUME_PDF_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#161622] border border-[#232334] hover:border-[#A78BFA] px-3 py-1.5 text-xs font-mono text-[#FAFAFA] transition-colors"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                      <span>Open PDF Tab</span>
                    </a>
                    <a
                      href={RESUME_PDF_PATH}
                      download={RESUME_DOWNLOAD_FILENAME}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setInspectorModalTab('closed')}
                  aria-label="Close modal"
                  className="rounded-lg bg-[#161622] border border-[#232334] hover:border-[#3B3654] p-2 text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {inspectorModalTab === 'resume' ? (
              <div className="mt-6 space-y-6">
                {/* Embedded Actual Uploaded PDF Resume with Object + Iframe Fallback (Desktop Only to avoid nested scroll on mobile/tablet) */}
                <div className="hidden lg:block rounded-xl overflow-hidden border border-[#232334] bg-[#08080C]">
                  <object
                    data={RESUME_PDF_PATH}
                    type="application/pdf"
                    className="w-full h-[620px]"
                  >
                    <iframe
                      src={RESUME_PDF_PATH}
                      title="Dushyant Narendrabhai Busa Official Resume PDF"
                      className="w-full h-[620px]"
                    />
                  </object>
                </div>

                {/* Accessible Structured Text Summary Matching Uploaded PDF Exactly */}
                <div className="rounded-xl bg-[#161622] border border-[#232334] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#232334]">
                    <div>
                      <h2 className="text-xl font-bold text-[#FAFAFA]">
                        {PERSONAL_INFO.fullName}
                      </h2>
                      <p className="text-xs font-mono text-[#A78BFA]">
                        {PERSONAL_INFO.professionalTitle}
                      </p>
                    </div>
                    <div className="text-xs font-mono text-[#A1A1AA] sm:text-right">
                      <div>{PERSONAL_INFO.location}</div>
                      <div>
                        {PERSONAL_INFO.phone} · {PERSONAL_INFO.email}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#A1A1AA]">
                    <div className="space-y-3">
                      <div>
                        <div className="font-mono text-[#FAFAFA] mb-1">CAREER OBJECTIVE</div>
                        <p className="leading-relaxed">{PERSONAL_INFO.careerObjective}</p>
                      </div>
                      <div>
                        <div className="font-mono text-[#FAFAFA] mb-1">TECHNICAL SKILLS</div>
                        <p>HTML · CSS · JavaScript · C · Java</p>
                      </div>
                      <div>
                        <div className="font-mono text-[#FAFAFA] mb-1">LANGUAGES</div>
                        <p>Gujarati · Hindi · English — Basic</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="font-mono text-[#FAFAFA] mb-1">EDUCATION</div>
                        <p className="text-[#FAFAFA] font-medium">
                          Bachelor of Computer Applications (BCA)
                        </p>
                        <p>Darshan University | Currently in 2nd Year | Expected Graduation: 2028</p>
                        <p className="mt-1">Class XII: 91.91 Percentile Rank | 2025</p>
                        <p>Class X: 88.61 Percentile Rank | 2023</p>
                      </div>
                      <div>
                        <div className="font-mono text-[#FAFAFA] mb-1">EXPERIENCE</div>
                        <p>
                          Fresher — currently seeking a first opportunity to gain professional
                          experience.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#A1A1AA]">
                  <span>File Path: /DESIGN.md (Project Root Specification)</span>
                  <span className="text-[#A78BFA]">VoltAgent / Awesome Design MD Format</span>
                </div>
                <pre className="rounded-xl bg-[#08080C] border border-[#232334] p-5 text-xs font-mono text-[#FAFAFA] break-words lg:overflow-x-auto leading-relaxed whitespace-pre-wrap">
                  {DESIGN_MD_SPEC_TEXT}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
