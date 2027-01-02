/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, MapPin } from 'lucide-react';
import { Header } from './components/Header';
import { Reveal } from './components/Reveal';
import { ProjectPreview } from './components/ProjectPreview';
import { ProjectModal, ResumeModal } from './components/Modals';
import { getSafeHref, isExternalHttpUrl } from './utils/safeUrl';
import {
  ABOUT_CONTENT,
  EDUCATION_PRIMARY,
  EDUCATION_PRIOR,
  HERO_CONTENT,
  JOURNEY_MILESTONES,
  NAV_ITEMS,
  PERSONAL_INFO,
  PROJECTS,
  ProjectItem,
  RESUME_DOWNLOAD_FILENAME,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<{ message: string; isError: boolean } | null>(null);

  const currentYear = new Date().getFullYear();

  // Observe visible sections to update active navigation indicator cleanly
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopy = (value: string, label: string) => {
    const showStatus = (message: string, isError: boolean) => {
      setCopiedText({ message, isError });
      window.setTimeout(() => setCopiedText(null), 2600);
    };

    if (!navigator.clipboard?.writeText) {
      showStatus('Copy unavailable in this browser — select the email manually.', true);
      return;
    }

    navigator.clipboard
      .writeText(value)
      .then(() => showStatus(`Copied ${label}`, false))
      .catch(() =>
        showStatus('Could not copy automatically — select the email manually.', true)
      );
  };

  return (
    <div className="min-h-screen bg-[#F8F7F3] text-[#171717]">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only fixed top-4 left-4 z-50 rounded-[4px] bg-[#171717] px-4 py-2.5 text-[13px] font-medium text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      {/* Sticky Minimal Editorial Navigation */}
      <Header activeSection={activeSection} />

      {/* Screen-reader Copy Feedback Toast */}
      <div aria-live="polite" aria-atomic="true">
        {copiedText && (
          <div
            role="status"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-[4px] border border-[#E5E3DE] bg-[#171717] px-4 py-2.5 text-[13px] font-medium text-[#F8F7F3]"
          >
            {!copiedText.isError && (
              <Check className="h-4 w-4 text-[#F8F7F3]" aria-hidden="true" />
            )}
            <span>{copiedText.message}</span>
          </div>
        )}
      </div>

      <main id="main-content">
        {/* =================================================================
            HERO SECTION
            ================================================================= */}
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="border-b border-[#E5E3DE]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-16 pt-16 pb-20 md:pt-24 md:pb-28 lg:pt-28 lg:pb-32">
            <Reveal immediate>
              <div className="mb-8 inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.04em] text-[#737373]">
                <MapPin className="h-3.5 w-3.5 text-[#526B91]" aria-hidden="true" />
                <span>{HERO_CONTENT.location}</span>
              </div>

              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.75rem,6.4vw,5.5rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-[#171717] text-balance max-w-[920px]"
              >
                {HERO_CONTENT.heading}
              </h1>

              <p className="mt-7 max-w-[680px] font-display text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium leading-[1.35] tracking-[-0.02em] text-[#171717] text-balance">
                {HERO_CONTENT.subheading}
              </p>

              <p className="mt-5 max-w-[600px] text-[15px] md:text-[16px] lg:text-[17px] leading-[1.68] text-[#525252]">
                {HERO_CONTENT.supportingText}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#171717] px-6 py-[14px] text-[14px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#526B91] whitespace-nowrap"
                >
                  <span>View My Work</span>
                </a>

                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_DOWNLOAD_FILENAME}
                  className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#171717] bg-transparent px-6 py-[14px] text-[14px] font-medium text-[#171717] transition-colors duration-200 hover:bg-[#EEECE6] whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="nav-link ml-1 text-[14px] font-medium text-[#525252] transition-colors duration-200 hover:text-[#171717] cursor-pointer whitespace-nowrap py-2"
                >
                  Preview Resume
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* =================================================================
            ABOUT SECTION
            ================================================================= */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-b border-[#E5E3DE]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-16 py-16 md:py-[88px] lg:py-[120px]">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                {/* Left Column: Editorial Heading + Verified Academic Profile Facts */}
                <div className="lg:col-span-5">
                  <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-3">
                    About
                  </div>
                  <h2
                    id="about-heading"
                    className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#171717] text-balance"
                  >
                    {ABOUT_CONTENT.heading}
                  </h2>

                  <dl className="mt-10 divide-y divide-[#E5E3DE] border-t border-b border-[#E5E3DE]">
                    {ABOUT_CONTENT.quickFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-3.5"
                      >
                        <dt className="text-[12px] font-medium tracking-[0.04em] text-[#737373]">
                          {fact.label}
                        </dt>
                        <dd className="text-[15px] text-[#171717] sm:text-right">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Right Column: Natural Personal Introduction */}
                <div className="lg:col-span-7 lg:pt-8 space-y-6">
                  {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] md:text-[16px] lg:text-[17px] leading-[1.72] text-[#525252]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  <div className="pt-4">
                    <a
                      href="#contact"
                      className="nav-link inline-flex items-center gap-1.5 text-[15px] font-medium text-[#171717] transition-colors duration-200 hover:text-[#526B91]"
                    >
                      <span>Get in touch</span>
                      <ArrowUpRight className="h-4 w-4 text-[#526B91]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* =================================================================
            SELECTED WORK SECTION
            ================================================================= */}
        <section
          id="work"
          aria-labelledby="work-heading"
          className="border-b border-[#E5E3DE]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-16 py-16 md:py-[88px] lg:py-[120px]">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 md:mb-16">
                <div>
                  <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-3">
                    Work
                  </div>
                  <h2
                    id="work-heading"
                    className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#171717]"
                  >
                    Selected Work.
                  </h2>
                </div>
                <p className="max-w-md text-[15px] md:text-[16px] leading-[1.6] text-[#525252]">
                  A small collection of personal and academic projects as I build toward full stack
                  web development.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {PROJECTS.map((project, index) => {
                const isFeatured = Boolean(project.featured);
                return (
                  <Reveal
                    key={project.id}
                    delay={index * 0.08}
                    className={
                      isFeatured
                        ? 'md:col-span-1 lg:col-span-7 flex'
                        : 'md:col-span-1 lg:col-span-5 flex'
                    }
                  >
                    <article
                      className={`group flex h-full w-full flex-col overflow-hidden rounded-[6px] border bg-[#FFFFFF] transition-colors duration-200 hover:border-[#526B91]/60 ${
                        isFeatured ? 'border-[#171717]/20' : 'border-[#E5E3DE]'
                      }`}
                    >
                      {/* Project Visual Preview */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Open details for ${project.title}`}
                        className="block w-full text-left cursor-pointer"
                      >
                        <ProjectPreview
                          visualType={project.visualType}
                          title={project.title}
                          featured={isFeatured}
                          imageSrc={project.imageSrc}
                          imageAlt={project.imageAlt}
                          previewCaption={project.previewCaption}
                        />
                      </button>

                      {/* Project Body */}
                      <div className={`flex flex-1 flex-col justify-between ${isFeatured ? 'p-6 md:p-8 lg:p-9' : 'p-6 md:p-8'}`}>
                        <div>
                          <div className="flex items-center justify-between gap-3 text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-3.5">
                            <span className="tabular-nums">{project.number}</span>
                            <span
                              className={
                                project.status === 'Featured Project' || project.status === 'In Progress'
                                  ? 'text-[#526B91]'
                                  : 'text-[#171717]'
                              }
                            >
                              {project.status}
                            </span>
                          </div>

                          <h3
                            className={`font-display font-medium leading-[1.16] tracking-[-0.03em] text-[#171717] ${
                              isFeatured
                                ? 'text-[clamp(1.625rem,2.7vw,2.25rem)]'
                                : 'text-[clamp(1.375rem,2.1vw,1.75rem)]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="text-left transition-colors duration-200 hover:text-[#526B91] cursor-pointer"
                            >
                              {project.title}
                            </button>
                          </h3>

                          <p className="mt-3 text-[15px] md:text-[16px] leading-[1.65] text-[#525252]">
                            {project.shortDescription}
                          </p>

                          {project.problemStatement && (
                            <div className="mt-5 border-l-2 border-[#526B91]/40 pl-4">
                              <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#526B91] mb-1">
                                Problem It Addresses
                              </div>
                              <p className="text-[14px] leading-[1.6] text-[#525252]">
                                {project.problemStatement}
                              </p>
                            </div>
                          )}

                          {/* Clean unboxed technology list or honest pending note */}
                          {project.technologies.length > 0 ? (
                            <div className="mt-6 text-[13px] font-medium text-[#737373]">
                              {project.technologies.join(' · ')}
                            </div>
                          ) : (
                            project.techNote && (
                              <div className="mt-6 text-[13px] text-[#737373]">
                                {project.techNote}
                              </div>
                            )
                          )}
                        </div>

                        {/* Card Actions */}
                        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#E5E3DE] pt-5 text-[14px] font-medium">
                          {(() => {
                            const safeGithubUrl = getSafeHref(project.githubUrl);
                            return safeGithubUrl ? (
                              <a
                                href={safeGithubUrl}
                                target={isExternalHttpUrl(safeGithubUrl) ? '_blank' : undefined}
                                rel={isExternalHttpUrl(safeGithubUrl) ? 'noopener noreferrer' : undefined}
                                className={
                                  isFeatured
                                    ? 'inline-flex items-center gap-1.5 rounded-[4px] bg-[#171717] px-4 py-2 text-[13px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#526B91]'
                                    : 'nav-link inline-flex items-center gap-1 text-[#171717] transition-colors duration-200 hover:text-[#526B91]'
                                }
                              >
                                <span>{isFeatured ? 'GitHub Repository' : 'GitHub'}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : (
                              <span className="text-[13px] text-[#737373]">
                                GitHub coming soon
                              </span>
                            );
                          })()}

                          {(() => {
                            const safeDemoUrl = getSafeHref(project.liveDemoUrl);
                            if (!safeDemoUrl) return null;
                            const external = isExternalHttpUrl(safeDemoUrl);
                            return (
                              <a
                                href={safeDemoUrl}
                                target={external ? '_blank' : undefined}
                                rel={external ? 'noopener noreferrer' : undefined}
                                className="nav-link inline-flex items-center gap-1 text-[#171717] transition-colors duration-200 hover:text-[#526B91]"
                              >
                                <span>{project.liveDemoLabel || 'Live Demo'}</span>
                              </a>
                            );
                          })()}

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="ml-auto inline-flex items-center gap-1 text-[13px] font-medium text-[#526B91] transition-colors duration-200 hover:text-[#171717] cursor-pointer"
                          >
                            <span>Details</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            SKILLS SECTION (Typography-based, Honest Learning Levels)
            ================================================================= */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="border-b border-[#E5E3DE]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-16 py-16 md:py-[88px] lg:py-[120px]">
            <Reveal>
              <div className="max-w-2xl mb-12 md:mb-16">
                <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-3">
                  Skills
                </div>
                <h2
                  id="skills-heading"
                  className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#171717]"
                >
                  Tools &amp; fundamentals.
                </h2>
                <p className="mt-4 text-[15px] md:text-[16px] leading-[1.65] text-[#525252]">
                  The languages, frontend tools, and computer science topics I am currently working
                  with and improving—listed honestly without arbitrary percentages.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {SKILL_GROUPS.map((group, groupIndex) => (
                <Reveal key={group.id} delay={groupIndex * 0.06}>
                  <div className="flex h-full flex-col rounded-[6px] border border-[#E5E3DE] bg-[#FFFFFF] p-6 md:p-8">
                    <div className="mb-6 border-b border-[#E5E3DE] pb-5">
                      <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#171717]">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.55] text-[#737373]">
                        {group.description}
                      </p>
                    </div>

                    <ul className="divide-y divide-[#E5E3DE]">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.id}
                          className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                        >
                          <div>
                            <div className="text-[16px] font-medium text-[#171717]">
                              {skill.name}
                            </div>
                            <div className="text-[12px] text-[#737373] mt-0.5">
                              {skill.category}
                            </div>
                          </div>
                          <span
                            className={`text-[12px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 ${
                              skill.level === 'Familiar'
                                ? 'text-[#526B91]'
                                : 'text-[#737373]'
                            }`}
                          >
                            {skill.level}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            EDUCATION & DEVELOPER JOURNEY SECTION
            ================================================================= */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="border-b border-[#E5E3DE]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-16 py-16 md:py-[88px] lg:py-[120px]">
            {/* Education */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-16 md:pb-20 border-b border-[#E5E3DE]">
                <div className="lg:col-span-5">
                  <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-3">
                    Education
                  </div>
                  <h2
                    id="education-heading"
                    className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#171717]"
                  >
                    Academic background.
                  </h2>
                </div>

                <div className="lg:col-span-7 space-y-8">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-[22px] md:text-[26px] font-medium tracking-[-0.02em] text-[#171717]">
                        {EDUCATION_PRIMARY.institution}
                      </h3>
                      <span className="text-[13px] font-medium text-[#526B91] tabular-nums">
                        {EDUCATION_PRIMARY.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[16px] font-medium text-[#171717]">
                      {EDUCATION_PRIMARY.degree}
                    </p>
                    <p className="mt-1 text-[14px] text-[#737373]">
                      {EDUCATION_PRIMARY.location}
                    </p>
                    <p className="mt-3 text-[15px] md:text-[16px] leading-[1.65] text-[#525252]">
                      {EDUCATION_PRIMARY.detail}
                    </p>
                  </div>

                  <div className="divide-y divide-[#E5E3DE] border-t border-[#E5E3DE]">
                    {EDUCATION_PRIOR.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-4"
                      >
                        <div>
                          <div className="text-[15px] font-medium text-[#171717]">
                            {entry.degree} · {entry.institution}
                          </div>
                          <div className="text-[13px] text-[#737373]">{entry.location}</div>
                        </div>
                        <div className="text-[13px] font-medium text-[#525252] tabular-nums">
                          {entry.detail} · {entry.period}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Developer Journey */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-16 md:pt-20">
                <div className="lg:col-span-5">
                  <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-3">
                    Journey
                  </div>
                  <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#171717]">
                    Developer journey.
                  </h2>
                  <p className="mt-4 max-w-sm text-[15px] md:text-[16px] leading-[1.65] text-[#525252]">
                    A steady sequence of what I have learned so far and what I am focusing on next.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <ol className="divide-y divide-[#E5E3DE] border-t border-b border-[#E5E3DE]">
                    {JOURNEY_MILESTONES.map((milestone) => (
                      <li
                        key={milestone.id}
                        className="grid grid-cols-12 gap-4 py-5 items-baseline"
                      >
                        <span className="col-span-2 sm:col-span-1 text-[12px] font-medium tracking-[0.04em] text-[#526B91] tabular-nums">
                          {milestone.step}
                        </span>
                        <div className="col-span-10 sm:col-span-11">
                          <h3 className="font-display text-[17px] md:text-[18px] font-medium text-[#171717]">
                            {milestone.title}
                          </h3>
                          <p className="mt-1 text-[15px] leading-[1.6] text-[#525252]">
                            {milestone.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* =================================================================
            CONTACT SECTION
            ================================================================= */}
        <section id="contact" aria-labelledby="contact-heading">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-16 py-16 md:py-[88px] lg:py-[120px]">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-6">
                  <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-3">
                    Contact
                  </div>
                  <h2
                    id="contact-heading"
                    className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#171717]"
                  >
                    Let&apos;s connect.
                  </h2>
                  <p className="mt-5 max-w-[460px] text-[15px] md:text-[17px] leading-[1.65] text-[#525252]">
                    I&apos;m always interested in learning, building projects, and connecting with
                    people who enjoy technology.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center justify-center rounded-[4px] bg-[#171717] px-6 py-[14px] text-[14px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#526B91] whitespace-nowrap"
                    >
                      Email Me
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.email, 'email address')}
                      className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#171717] bg-transparent px-6 py-[14px] text-[14px] font-medium text-[#171717] transition-colors duration-200 hover:bg-[#EEECE6] cursor-pointer whitespace-nowrap"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 lg:pt-8">
                  <ul className="divide-y divide-[#E5E3DE] border-t border-b border-[#E5E3DE]">
                    <li className="py-5">
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="group flex items-center justify-between gap-4 transition-colors"
                      >
                        <div>
                          <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-1">
                            Email
                          </div>
                          <div className="text-[16px] md:text-[17px] font-medium text-[#171717] group-hover:text-[#526B91] transition-colors break-all">
                            {PERSONAL_INFO.email}
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-5 w-5 text-[#737373] group-hover:text-[#526B91] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>

                    <li className="py-5">
                      <a
                        href={PERSONAL_INFO.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 transition-colors"
                      >
                        <div>
                          <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-1">
                            GitHub
                          </div>
                          <div className="text-[16px] md:text-[17px] font-medium text-[#171717] group-hover:text-[#526B91] transition-colors break-all">
                            {PERSONAL_INFO.githubHandle}
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-5 w-5 text-[#737373] group-hover:text-[#526B91] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>

                    <li className="py-5">
                      <a
                        href={PERSONAL_INFO.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 transition-colors"
                      >
                        <div>
                          <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-1">
                            LinkedIn
                          </div>
                          <div className="text-[16px] md:text-[17px] font-medium text-[#171717] group-hover:text-[#526B91] transition-colors break-all">
                            {PERSONAL_INFO.linkedinHandle}
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-5 w-5 text-[#737373] group-hover:text-[#526B91] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* =================================================================
          DARK MINIMAL FOOTER (#171717 bg / #F8F7F3 text)
          ================================================================= */}
      <footer className="bg-[#171717] text-[#F8F7F3]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-16 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2E2E2E]">
            <div className="md:col-span-6 space-y-4">
              <a
                href="#home"
                aria-label="Back to top — Dushyant Busa"
                className="inline-block font-display text-[36px] md:text-[42px] font-bold tracking-[-0.04em] leading-none text-[#F8F7F3] transition-colors duration-200 hover:text-[#9DB4D4]"
              >
                {PERSONAL_INFO.logo}
              </a>
              <p className="max-w-sm text-[15px] leading-[1.6] text-[#B8B6B0]">
                {PERSONAL_INFO.footerSummary}
              </p>
            </div>

            <div className="md:col-span-6 flex flex-col sm:flex-row md:justify-end gap-10 sm:gap-16">
              <div className="space-y-3">
                <div className="text-[12px] font-medium tracking-[0.04em] text-[#9A9892]">
                  Connect
                </div>
                <ul className="space-y-2.5 text-[15px]">
                  <li>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-[#F8F7F3] transition-colors duration-200 hover:text-[#9DB4D4]"
                    >
                      Email
                    </a>
                  </li>
                  <li>
                    <a
                      href={PERSONAL_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F8F7F3] transition-colors duration-200 hover:text-[#9DB4D4]"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href={PERSONAL_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F8F7F3] transition-colors duration-200 hover:text-[#9DB4D4]"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <div className="text-[12px] font-medium tracking-[0.04em] text-[#9A9892]">
                  Resume
                </div>
                <ul className="space-y-2.5 text-[15px]">
                  <li>
                    <a
                      href={RESUME_PDF_PATH}
                      download={RESUME_DOWNLOAD_FILENAME}
                      className="text-[#F8F7F3] transition-colors duration-200 hover:text-[#9DB4D4]"
                    >
                      Download PDF
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="text-[#F8F7F3] transition-colors duration-200 hover:text-[#9DB4D4] cursor-pointer"
                    >
                      Preview Resume
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#9A9892]">
            <p className="tabular-nums">
              © {currentYear} {PERSONAL_INFO.displayName}. All rights reserved.
            </p>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-[#F8F7F3] transition-colors duration-200 hover:text-[#9DB4D4]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Native Official Resume Preview Modal */}
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumePdfPath={RESUME_PDF_PATH}
        downloadFilename={RESUME_DOWNLOAD_FILENAME}
        profileSummary={PERSONAL_INFO.resumeProfileSummary}
        careerObjective={PERSONAL_INFO.resumeCareerObjective}
      />
    </div>
  );
}
