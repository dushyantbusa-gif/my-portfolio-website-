import React, { useEffect } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreview';
import { getSafeAnchorId, getSafeHref, isExternalHttpUrl } from '../utils/safeUrl';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/45 p-4 md:p-8 overflow-y-auto"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-[6px] border border-[#E5E3DE] bg-[#FFFFFF] my-auto"
          >
            <div className="flex items-center justify-between border-b border-[#E5E3DE] px-6 py-4">
              <div className="flex items-center gap-2 text-[12px] font-medium tracking-[0.04em] text-[#737373]">
                <span className="tabular-nums">Project {project.number}</span>
                <span aria-hidden="true">·</span>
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
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#E5E3DE] text-[#171717] transition-colors duration-150 hover:bg-[#EEECE6] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="group">
              <ProjectPreview
                visualType={project.visualType}
                title={project.title}
                featured={project.featured}
                imageSrc={project.imageSrc}
                imageAlt={project.imageAlt}
                previewCaption={project.previewCaption}
              />
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-[26px] md:text-[30px] font-medium tracking-[-0.03em] text-[#171717]"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-[#525252]">
                  {project.fullDescription}
                </p>
              </div>

              {project.problemStatement && (
                <div className="border-t border-[#E5E3DE] pt-5">
                  <div className="text-[12px] font-medium tracking-[0.04em] text-[#526B91] mb-2">
                    Problem It Addresses
                  </div>
                  <p className="text-[15px] leading-[1.65] text-[#525252]">
                    {project.problemStatement}
                  </p>
                </div>
              )}

              <div className="border-t border-[#E5E3DE] pt-5">
                <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-2">
                  Technologies
                </div>
                {project.technologies.length > 0 ? (
                  <div className="text-[15px] text-[#171717]">
                    {project.technologies.join(' · ')}
                  </div>
                ) : (
                  <div className="text-[14px] text-[#737373]">
                    {project.techNote || 'Stack details pending repository verification.'}
                  </div>
                )}
              </div>

              <div className="border-t border-[#E5E3DE] pt-5">
                <div className="text-[12px] font-medium tracking-[0.04em] text-[#737373] mb-2.5">
                  Project Notes
                </div>
                <ul className="space-y-1.5 text-[15px] leading-[1.6] text-[#525252]">
                  {project.notes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 rounded-full bg-[#526B91] shrink-0" aria-hidden="true" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#E5E3DE] pt-5">
                {(() => {
                  const safeGithubUrl = getSafeHref(project.githubUrl);
                  return safeGithubUrl ? (
                    <a
                      href={safeGithubUrl}
                      target={isExternalHttpUrl(safeGithubUrl) ? '_blank' : undefined}
                      rel={isExternalHttpUrl(safeGithubUrl) ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 rounded-[4px] bg-[#171717] px-5 py-3 text-[14px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#526B91]"
                    >
                      <span>{project.githubLabel || 'GitHub'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[14px] text-[#737373]">
                      GitHub repository will be linked once completed.
                    </span>
                  );
                })()}

                {(() => {
                  const safeDemoUrl = getSafeHref(project.liveDemoUrl);
                  if (!safeDemoUrl) return null;
                  const external = isExternalHttpUrl(safeDemoUrl);
                  const anchorId = getSafeAnchorId(safeDemoUrl);
                  return (
                    <a
                      href={safeDemoUrl}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (anchorId) {
                          e.preventDefault();
                          onClose();
                          const target = document.getElementById(anchorId);
                          target?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-[4px] border border-[#171717] bg-transparent px-5 py-3 text-[14px] font-medium text-[#171717] transition-colors duration-200 hover:bg-[#EEECE6]"
                    >
                      <span>{project.liveDemoLabel || 'Live Demo'}</span>
                    </a>
                  );
                })()}

                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto inline-flex items-center gap-1.5 text-[14px] font-medium text-[#737373] transition-colors hover:text-[#171717] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const ResumeModal: React.FC<{
  open: boolean;
  onClose: () => void;
  resumePdfPath: string;
  downloadFilename: string;
  profileSummary: string;
  careerObjective: string;
}> = ({
  open,
  onClose,
  resumePdfPath,
  downloadFilename,
  profileSummary,
  careerObjective,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start md:items-center justify-center bg-[#171717]/45 p-4 md:p-8 overflow-y-auto"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-[6px] border border-[#E5E3DE] bg-[#FFFFFF] my-auto"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E3DE] px-5 py-4 md:px-6">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-display text-[17px] font-medium text-[#171717]"
                >
                  Resume Preview
                </h3>
                <p className="text-[12px] text-[#737373]">
                  Dushyant_Busa_Resume.pdf · Official one-page document
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={getSafeHref(resumePdfPath) || '#'}
                  download={downloadFilename}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#171717] px-4 py-2 text-[13px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#526B91] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#E5E3DE] text-[#171717] transition-colors duration-150 hover:bg-[#EEECE6] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Native HTML/CSS Replica of Official PDF (avoids sandboxed Chrome iframe PDF blocks) */}
            <div className="p-5 md:p-8 bg-[#F8F7F3]">
              <div className="mx-auto max-w-2xl overflow-hidden rounded-[4px] border border-[#E5E3DE] bg-[#FFFFFF] grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 bg-[#414148] text-white p-6 space-y-5">
                  <div>
                    <div className="font-display text-[22px] font-semibold leading-tight tracking-tight">
                      Dushyant
                      <br />
                      Narendrabhai
                      <br />
                      Busa
                    </div>
                    <div className="mt-3 space-y-1 text-[12px] text-[#E6E6EA]">
                      <div>Rajkot, Gujarat</div>
                      <div className="tabular-nums">9510329185</div>
                      <div className="break-all">dusyantbusa@gmail.com</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.06em] text-white mb-1.5">
                      Profile
                    </div>
                    <p className="text-[11.5px] leading-[1.55] text-[#F4F4F6]">
                      {profileSummary}
                    </p>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.06em] text-white mb-1.5">
                      Technical Skills
                    </div>
                    <ul className="space-y-1 text-[11.5px] text-white">
                      <li>· HTML</li>
                      <li>· CSS</li>
                      <li>· JavaScript</li>
                      <li>· C</li>
                      <li>· Java</li>
                    </ul>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.06em] text-white mb-1.5">
                      Languages
                    </div>
                    <ul className="space-y-1 text-[11.5px] text-white">
                      <li>· Gujarati</li>
                      <li>· Hindi</li>
                      <li>· English — Basic</li>
                    </ul>
                  </div>
                </div>

                <div className="sm:col-span-7 bg-[#FFFFFF] text-[#171717] p-6 space-y-4">
                  <div>
                    <div className="font-display text-[15px] font-semibold text-[#27364A] mb-1">
                      Career Objective
                    </div>
                    <p className="text-[12px] leading-[1.6] text-[#414148]">{careerObjective}</p>
                  </div>

                  <div>
                    <div className="font-display text-[15px] font-semibold text-[#27364A] mb-1.5">
                      Education
                    </div>
                    <div className="space-y-2.5 text-[12px]">
                      <div>
                        <div className="font-semibold text-[#171717]">
                          Bachelor of Computer Applications (BCA)
                        </div>
                        <div className="text-[#737373]">
                          Darshan University | Second Year | Expected Graduation: 2028
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#171717]">Class XII</div>
                        <div className="text-[#737373] tabular-nums">91.91 Percentile Rank | 2025</div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#171717]">Class X</div>
                        <div className="text-[#737373] tabular-nums">88.61 Percentile Rank | 2023</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="font-display text-[15px] font-semibold text-[#27364A] mb-1">
                      Relevant Skills
                    </div>
                    <ul className="space-y-1 text-[12px] text-[#414148]">
                      <li>· Foundational programming knowledge in C and Java</li>
                      <li>· Basic web development knowledge using HTML, CSS, and JavaScript</li>
                      <li>· Logical thinking and problem-solving</li>
                      <li>· Willingness to learn and adapt to new technologies</li>
                    </ul>
                  </div>

                  <div>
                    <div className="font-display text-[15px] font-semibold text-[#27364A] mb-1">
                      Interests
                    </div>
                    <ul className="space-y-1 text-[12px] text-[#414148]">
                      <li>· Web Development · Programming · Problem Solving</li>
                      <li>· Exploring New Technologies</li>
                    </ul>
                  </div>

                  <div>
                    <div className="font-display text-[15px] font-semibold text-[#27364A] mb-1">
                      Experience
                    </div>
                    <p className="text-[12px] leading-[1.55] text-[#414148]">
                      Fresher — currently seeking a first opportunity to gain professional
                      experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
