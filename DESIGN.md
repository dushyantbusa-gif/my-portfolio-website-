# DESIGN.md — Minimal Editorial Light System

Design system for **Dushyant Narendrabhai Busa** (`Aspiring Full Stack Developer` · BCA 2nd Year Student, Darshan University, Rajkot, Gujarat, India).

Inspired by minimal editorial layout principles (Lauren Waller), restrained expressive typography (Koysor Abdul), and clear project presentation (Matt Farley), crafted as an original light-theme developer portfolio.

---

## 1. Visual Theme & Posture

- **Aesthetic**: Minimal Editorial Light Theme — warm off-white paper canvas, crisp white cards, charcoal ink typography, hairline warm borders, and a single muted slate-blue accent.
- **Authenticity**: Built with zero invented screenshots, zero AI-generated portraits, zero fake testimonials, and zero fabricated proficiency percentages or metrics.
- **Budget**: ₹0 — uses free Google Fonts, native SVG schematics, and open-source frontend tooling.

---

## 2. Color Tokens

Defined in `src/index.css` via Tailwind v4 `@theme` and `:root` custom properties:

| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-bg-primary` | `#F8F7F3` | Primary page canvas (warm off-white) |
| `--color-bg-secondary` | `#FFFFFF` | Cards, modals, elevated surfaces |
| `--color-text-primary` | `#171717` | Headings, primary copy, dark footer background |
| `--color-text-secondary` | `#737373` | Supporting prose, metadata, labels |
| `--color-accent` | `#526B91` | Muted slate-blue interactive accent & focus states |
| `--color-border` | `#E5E3DE` | `1px` structural dividers and card borders |
| `--color-hover` | `#EEECE6` | Subtle neutral hover fill |

The footer intentionally inverts the palette (`#171717` background with `#F8F7F3` text) to close the page with editorial contrast.

---

## 3. Typography

- **Headings & Brand Mark (`DB.`)**: `DM Sans` (`500`, `600`, `700`) via Google Fonts.
- **Body, Navigation & Controls**: `Inter` (`400`, `500`, `600`) via Google Fonts.
- **Layout Rhythm**:
  - Max content width: `1200px` centered.
  - Horizontal padding: `px-5 md:px-8 lg:px-16`.
  - Section vertical rhythm: `py-16 md:py-[88px] lg:py-[120px]`.
  - Sticky header height: `80px` with `scroll-margin-top: 84px` on section anchors.

---

## 4. Motion & Accessibility

- **Library**: `motion/react` via `src/components/Reveal.tsx` (`480–500ms` ease-out reveals animating only `opacity` and `transform`).
- **Reduced Motion**: Respects `prefers-reduced-motion` across CSS transitions and Framer Motion reveals.
- **Keyboard & Focus**:
  - Skip-to-content link targeting `#main-content`.
  - Visible `:focus-visible` outline rings in `#526B91`.
  - Active navigation link underline states (`.nav-link`).
  - `Escape` key dismissal for mobile menu, project detail modal, and resume viewer modal.
  - `aria-live` toast feedback when copying email to clipboard.

---

## 5. Resume Preview & Project Visuals

- **Resume Viewer (`ResumeModal`)**: Renders a faithful native HTML/CSS replica of `public/Dushyant_Busa_Resume.pdf` (no `<object>`, `<iframe>`, or `blob:` PDF embeds, avoiding sandboxed-frame blocks in Chrome) paired with a direct PDF download link.
- **Project Previews (`ProjectPreview`)**: Supports real screenshots via `imageSrc` in `src/data/portfolioData.ts`. Until screenshots are published in the repositories, renders an honest isometric architectural `Concept Schematic` for **Darshan University 3D Campus Map** (featured primary project) and a `Live Layout Preview` composition for **Personal Portfolio Website**.
