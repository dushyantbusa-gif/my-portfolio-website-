import React from 'react';
import { MapPin } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  visualType: ProjectItem['visualType'];
  title: string;
}

/**
 * Honest architectural preview visuals for projects without published screenshots.
 * - `campus-map`: Minimal geometric campus schematic explicitly labeled as In Progress.
 * - `portfolio`: Faithful miniature typographic composition of this editorial website.
 */
export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ visualType, title }) => {
  if (visualType === 'campus-map') {
    return (
      <div
        role="img"
        aria-label={`${title} — minimal campus layout schematic preview (project in progress)`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F7F3] border-b border-[#E5E3DE]"
      >
        <svg
          viewBox="0 0 640 400"
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Subtle architectural blueprint grid */}
          <defs>
            <pattern id="campus-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E5E3DE" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="640" height="400" fill="#F8F7F3" />
          <rect width="640" height="400" fill="url(#campus-grid)" />

          {/* Clean schematic walkways */}
          <path d="M 40 205 L 600 205" stroke="#D5D2CA" strokeWidth="14" strokeLinecap="round" />
          <path d="M 320 40 L 320 360" stroke="#D5D2CA" strokeWidth="12" strokeLinecap="round" />
          <path d="M 155 110 L 155 295" stroke="#E5E3DE" strokeWidth="8" strokeLinecap="round" />
          <path d="M 485 110 L 485 295" stroke="#E5E3DE" strokeWidth="8" strokeLinecap="round" />

          {/* Minimal building footprints */}
          <rect x="82" y="88" width="146" height="82" rx="4" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          <rect x="398" y="84" width="160" height="86" rx="4" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          <rect x="96" y="242" width="174" height="78" rx="4" fill="#FFFFFF" stroke="#526B91" strokeWidth="1.5" />
          <rect x="392" y="246" width="140" height="72" rx="4" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          <circle cx="320" cy="205" r="24" fill="#F8F7F3" stroke="#526B91" strokeWidth="1.5" />
          <circle cx="320" cy="205" r="5" fill="#526B91" />

          {/* Architectural block labels */}
          <text x="155" y="133" textAnchor="middle" fill="#171717" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="500">
            Academic Block
          </text>
          <text x="478" y="131" textAnchor="middle" fill="#171717" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="500">
            Library &amp; Labs
          </text>
          <text x="183" y="285" textAnchor="middle" fill="#526B91" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
            BCA Department
          </text>
          <text x="462" y="286" textAnchor="middle" fill="#171717" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="500">
            Student Facilities
          </text>
        </svg>

        <div className="pointer-events-none absolute left-4 bottom-4 flex items-center gap-1.5 bg-[#FFFFFF]/95 border border-[#E5E3DE] px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-[#525252] rounded-[3px]">
          <MapPin className="h-3 w-3 text-[#526B91]" aria-hidden="true" />
          <span>Concept Schematic</span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} — faithful miniature preview of the light-theme editorial portfolio layout`}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F7F3] border-b border-[#E5E3DE] p-5 sm:p-7 flex flex-col justify-between"
    >
      <div className="flex h-full w-full flex-col justify-between rounded-[4px] border border-[#E5E3DE] bg-[#F8F7F3] p-5 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <div className="flex items-center justify-between border-b border-[#E5E3DE] pb-3">
          <span className="font-display text-sm font-bold tracking-[-0.04em] text-[#171717]">
            DB.
          </span>
          <div className="flex items-center gap-3 text-[10px] font-medium text-[#737373]">
            <span>About</span>
            <span>Work</span>
            <span>Skills</span>
            <span>Contact</span>
          </div>
        </div>

        <div className="my-auto py-4">
          <div className="text-[10px] font-medium tracking-[0.04em] text-[#737373] mb-2">
            Rajkot, Gujarat, India
          </div>
          <div className="font-display text-2xl sm:text-[32px] font-semibold tracking-[-0.045em] leading-[1.05] text-[#171717]">
            Hi, I&apos;m
            <br />
            Dushyant Busa.
          </div>
          <div className="mt-2.5 max-w-[260px] text-[11px] leading-[1.45] text-[#737373]">
            Aspiring Full Stack Developer exploring the web and building practical projects.
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-[#E5E3DE] pt-3">
          <span className="rounded-[2px] bg-[#171717] px-2.5 py-1 text-[10px] font-medium text-[#FFFFFF]">
            View My Work
          </span>
          <span className="rounded-[2px] border border-[#171717] px-2.5 py-1 text-[10px] font-medium text-[#171717]">
            Download Resume
          </span>
        </div>
      </div>
    </div>
  );
};
