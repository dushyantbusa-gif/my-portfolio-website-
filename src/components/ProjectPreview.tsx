import React from 'react';
import { Box, LayoutTemplate } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { getSafeImageSrc } from '../utils/safeUrl';

interface ProjectPreviewProps {
  visualType: ProjectItem['visualType'];
  title: string;
  featured?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  previewCaption?: string;
}

/**
 * Project visual renderer:
 * - Renders a genuine screenshot when `imageSrc` is supplied in portfolioData.ts.
 * - Otherwise renders an honest, clearly labeled architectural schematic (`campus-map`)
 *   or faithful miniature layout composition (`portfolio`) — never fake screenshots.
 */
export const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  visualType,
  title,
  featured = false,
  imageSrc,
  imageAlt,
  previewCaption,
}) => {
  const safeImageSrc = getSafeImageSrc(imageSrc);

  if (safeImageSrc) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-[#E5E3DE] bg-[#F8F7F3] ${
          featured ? 'aspect-[16/10]' : 'aspect-[16/11]'
        }`}
      >
        <img
          src={safeImageSrc}
          alt={imageAlt || `${title} screenshot`}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          loading="lazy"
        />
        {previewCaption && (
          <div className="pointer-events-none absolute left-4 bottom-4 rounded-[3px] border border-[#E5E3DE] bg-[#FFFFFF]/95 px-2.5 py-1 text-[11px] font-medium tracking-[0.03em] text-[#525252]">
            {previewCaption}
          </div>
        )}
      </div>
    );
  }

  if (visualType === 'campus-map') {
    return (
      <div
        role="img"
        aria-label={`${title} — architectural isometric concept schematic (repository screenshot not yet published)`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E3DE] bg-[#F3F1EC]"
      >
        <svg
          viewBox="0 0 760 475"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="iso-dot-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#D5D2C9" />
            </pattern>
            <linearGradient id="ground-plane" x1="120" y1="180" x2="640" y2="410" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EFECE5" />
            </linearGradient>
          </defs>

          {/* Warm editorial paper backdrop */}
          <rect width="760" height="475" fill="#F3F1EC" />
          <rect width="760" height="475" fill="url(#iso-dot-grid)" />

          {/* Architectural ground elevation platform (isometric) */}
          <polygon
            points="380,96 668,242 380,388 92,242"
            fill="url(#ground-plane)"
            stroke="#C9C5BC"
            strokeWidth="1.2"
          />
          <polygon
            points="92,242 380,388 380,404 92,258"
            fill="#E5E2DA"
            stroke="#C9C5BC"
            strokeWidth="1"
          />
          <polygon
            points="380,388 668,242 668,258 380,404"
            fill="#DAD6CC"
            stroke="#C9C5BC"
            strokeWidth="1"
          />

          {/* Isometric walkways on campus plane */}
          <line x1="236" y1="169" x2="524" y2="315" stroke="#DFDCD3" strokeWidth="18" strokeLinecap="butt" />
          <line x1="524" y1="169" x2="236" y2="315" stroke="#DFDCD3" strokeWidth="18" strokeLinecap="butt" />
          <line x1="236" y1="169" x2="524" y2="315" stroke="#C9C5BC" strokeWidth="0.9" strokeDasharray="5 5" />
          <line x1="524" y1="169" x2="236" y2="315" stroke="#C9C5BC" strokeWidth="0.9" strokeDasharray="5 5" />

          {/* Central courtyard ring */}
          <ellipse cx="380" cy="242" rx="46" ry="23" fill="#F8F7F3" stroke="#526B91" strokeWidth="1.4" />
          <ellipse cx="380" cy="242" rx="18" ry="9" fill="#526B91" fillOpacity="0.16" stroke="#526B91" strokeWidth="1" />

          {/* Back-left isometric block */}
          <g>
            {/* shadow */}
            <polygon points="240,192 316,154 378,185 302,223" fill="#171717" fillOpacity="0.06" />
            {/* top */}
            <polygon points="240,136 316,98 378,129 302,167" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
            {/* left */}
            <polygon points="240,136 302,167 302,216 240,185" fill="#ECEAE3" stroke="#171717" strokeWidth="1.25" />
            {/* right */}
            <polygon points="302,167 378,129 378,178 302,216" fill="#DEDBD2" stroke="#171717" strokeWidth="1.25" />
            {/* architectural floor lines */}
            <line x1="240" y1="152" x2="302" y2="183" stroke="#B7B3A8" strokeWidth="0.8" />
            <line x1="240" y1="168" x2="302" y2="199" stroke="#B7B3A8" strokeWidth="0.8" />
            <line x1="302" y1="183" x2="378" y2="145" stroke="#B7B3A8" strokeWidth="0.8" />
            <line x1="302" y1="199" x2="378" y2="161" stroke="#B7B3A8" strokeWidth="0.8" />
          </g>

          {/* Back-right isometric block */}
          <g>
            <polygon points="416,174 494,135 568,172 490,211" fill="#171717" fillOpacity="0.06" />
            <polygon points="416,138 494,99 568,136 490,175" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
            <polygon points="416,138 490,175 490,206 416,169" fill="#ECEAE3" stroke="#171717" strokeWidth="1.25" />
            <polygon points="490,175 568,136 568,167 490,206" fill="#DEDBD2" stroke="#171717" strokeWidth="1.25" />
            <line x1="416" y1="154" x2="490" y2="191" stroke="#B7B3A8" strokeWidth="0.8" />
            <line x1="490" y1="191" x2="568" y2="152" stroke="#B7B3A8" strokeWidth="0.8" />
          </g>

          {/* Front-left featured accent block (highlighted in muted slate blue) */}
          <g>
            <polygon points="184,256 266,215 338,251 256,292" fill="#526B91" fillOpacity="0.1" />
            <polygon points="184,210 266,169 338,205 256,246" fill="#FFFFFF" stroke="#526B91" strokeWidth="1.6" />
            <polygon points="184,210 256,246 256,288 184,252" fill="#E7EDF5" stroke="#526B91" strokeWidth="1.4" />
            <polygon points="256,246 338,205 338,247 256,288" fill="#D5DFEC" stroke="#526B91" strokeWidth="1.4" />
            <line x1="184" y1="224" x2="256" y2="260" stroke="#526B91" strokeOpacity="0.45" strokeWidth="0.9" />
            <line x1="184" y1="238" x2="256" y2="274" stroke="#526B91" strokeOpacity="0.45" strokeWidth="0.9" />
            <line x1="256" y1="260" x2="338" y2="219" stroke="#526B91" strokeOpacity="0.45" strokeWidth="0.9" />
            <line x1="256" y1="274" x2="338" y2="233" stroke="#526B91" strokeOpacity="0.45" strokeWidth="0.9" />
          </g>

          {/* Front-right low pavilion block */}
          <g>
            <polygon points="424,284 494,249 560,282 490,317" fill="#171717" fillOpacity="0.06" />
            <polygon points="424,258 494,223 560,256 490,291" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
            <polygon points="424,258 490,291 490,315 424,282" fill="#ECEAE3" stroke="#171717" strokeWidth="1.25" />
            <polygon points="490,291 560,256 560,280 490,315" fill="#DEDBD2" stroke="#171717" strokeWidth="1.25" />
          </g>

          {/* Minimal elevation pin above highlighted zone */}
          <line x1="380" y1="242" x2="380" y2="196" stroke="#526B91" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="380" cy="190" r="6" fill="#526B91" />
          <circle cx="380" cy="190" r="11" stroke="#526B91" strokeOpacity="0.35" strokeWidth="1.2" />

          {/* Clean editorial compass & axis callout */}
          <g transform="translate(656, 66)">
            <circle cx="0" cy="0" r="22" fill="#F8F7F3" stroke="#C9C5BC" strokeWidth="1" />
            <line x1="0" y1="-15" x2="0" y2="15" stroke="#737373" strokeWidth="1" />
            <line x1="-15" y1="0" x2="15" y2="0" stroke="#737373" strokeWidth="1" />
            <polygon points="0,-16 -3.5,-6 3.5,-6" fill="#526B91" />
            <text x="0" y="-26" textAnchor="middle" fill="#525252" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600" letterSpacing="0.08em">
              N
            </text>
          </g>

          {/* Quiet top-left architectural title plate */}
          <text x="34" y="46" fill="#171717" fontSize="11.5" fontFamily="DM Sans, sans-serif" fontWeight="600" letterSpacing="0.08em">
            DARSHAN UNIVERSITY · 3D CAMPUS STUDY
          </text>
          <text x="34" y="64" fill="#737373" fontSize="10.5" fontFamily="Inter, sans-serif">
            Isometric structural concept — replace with repository screenshot when public
          </text>

          {/* Subtle bottom-right scale tick */}
          <g transform="translate(596, 434)">
            <text x="0" y="-6" fill="#737373" fontSize="9.5" fontFamily="Inter, sans-serif" letterSpacing="0.06em">
              CONCEPT VIEW
            </text>
            <line x1="0" y1="2" x2="124" y2="2" stroke="#737373" strokeWidth="1" />
            <line x1="0" y1="-2" x2="0" y2="6" stroke="#737373" strokeWidth="1" />
            <line x1="62" y1="-1" x2="62" y2="5" stroke="#737373" strokeWidth="1" />
            <line x1="124" y1="-2" x2="124" y2="6" stroke="#737373" strokeWidth="1" />
          </g>
        </svg>

        <div className="pointer-events-none absolute left-4 bottom-4 flex items-center gap-1.5 rounded-[3px] border border-[#E5E3DE] bg-[#FFFFFF]/95 px-2.5 py-1 text-[11px] font-medium tracking-[0.03em] text-[#525252]">
          <Box className="h-3 w-3 text-[#526B91]" aria-hidden="true" />
          <span>{previewCaption || 'Concept Schematic'}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} — live editorial layout composition preview`}
      className={`relative w-full overflow-hidden border-b border-[#E5E3DE] bg-[#F3F1EC] p-4 sm:p-5 flex flex-col justify-between ${
        featured ? 'aspect-[16/10]' : 'aspect-[16/10] lg:aspect-[16/11]'
      }`}
    >
      <div className="flex h-full w-full flex-col justify-between rounded-[4px] border border-[#E5E3DE] bg-[#F8F7F3] p-4 pb-8 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <div className="flex items-center justify-between border-b border-[#E5E3DE] pb-2">
          <span className="font-display text-[13px] font-bold tracking-[-0.04em] text-[#171717]">
            DB.
          </span>
          <div className="flex items-center gap-2.5 text-[9.5px] font-medium text-[#737373]">
            <span>About</span>
            <span>Work</span>
            <span>Skills</span>
            <span>Contact</span>
          </div>
        </div>

        <div className="my-auto py-2">
          <div className="text-[9.5px] font-medium tracking-[0.04em] text-[#737373] mb-1">
            Rajkot, Gujarat, India
          </div>
          <div className="font-display text-[21px] sm:text-[24px] font-semibold tracking-[-0.045em] leading-[1.05] text-[#171717]">
            Hi, I&apos;m
            <br />
            Dushyant Busa.
          </div>
          <div className="mt-1.5 max-w-[230px] text-[10px] leading-[1.4] text-[#737373]">
            An aspiring Full Stack Developer exploring the web and building ideas into real projects.
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#E5E3DE] pt-2">
          <div className="flex items-center gap-1.5">
            <span className="rounded-[2px] bg-[#171717] px-2 py-0.5 text-[9px] font-medium text-[#FFFFFF]">
              View My Work
            </span>
            <span className="rounded-[2px] border border-[#171717] px-2 py-0.5 text-[9px] font-medium text-[#171717]">
              Resume
            </span>
          </div>
          <span className="text-[9px] text-[#737373]">Light Editorial</span>
        </div>
      </div>

      <div className="pointer-events-none absolute left-4 bottom-3.5 flex items-center gap-1.5 rounded-[3px] border border-[#E5E3DE] bg-[#FFFFFF]/95 px-2.5 py-1 text-[11px] font-medium tracking-[0.03em] text-[#525252]">
        <LayoutTemplate className="h-3 w-3 text-[#526B91]" aria-hidden="true" />
        <span>{previewCaption || 'Live Layout Preview'}</span>
      </div>
    </div>
  );
};
