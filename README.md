# Dushyant Busa — Personal Portfolio

Minimal editorial light-theme developer portfolio for **Dushyant Narendrabhai Busa**, a 2nd-year **Bachelor of Computer Applications (BCA)** student at **Darshan University**, Rajkot, Gujarat, India (Expected Graduation: 2028).

---

## Profile

- **Name**: Dushyant Narendrabhai Busa (`DB.`)
- **Role**: Student Developer · Web Development Enthusiast (`Aspiring Full Stack Developer`)
- **Location**: Rajkot, Gujarat, India
- **Email**: `dusyantbusa@gmail.com`
- **Phone**: `9510329185`
- **GitHub**: [github.com/dushyantbusa-gif](https://github.com/dushyantbusa-gif)
- **LinkedIn**: [linkedin.com/in/dushyant-busa-4a98a6452](https://www.linkedin.com/in/dushyant-busa-4a98a6452/)
- **Resume**: `/Dushyant_Busa_Resume.pdf` (available to preview in a native modal and download directly)

---

## Selected Projects

1. **Darshan Campus Map** (`In Progress`) — Interactive campus navigation concept for Darshan University. Uses an honest labeled concept schematic; GitHub repository coming soon.
2. **Personal Portfolio** (`Live`) — Minimal editorial developer portfolio built with React 19, TypeScript, Tailwind CSS v4, and Motion. Source: [my-portfolio-website-](https://github.com/dushyantbusa-gif/my-portfolio-website-).

---

## Skills (Honest Levels)

- **Frontend**: HTML (`Familiar`), CSS (`Familiar`), JavaScript (`Basic`), React.js (`Learning`)
- **Programming**: C (`Basic`), Java (`Basic`), Python (`Learning`)
- **Computer Science**: DBMS (`Learning`), Data Structures (`Learning`)

---

## Tech Stack & Structure

- **Framework**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4 with editorial light tokens (`src/index.css`, documented in `DESIGN.md`)
- **Motion & Icons**: `motion/react`, `lucide-react`
- **Fonts**: `DM Sans` (headings) and `Inter` (body) via Google Fonts
- **SEO & Social**: Metadata, JSON-LD `Person` schema, `public/og-image.svg`, `public/robots.txt`

### Key Files

- `src/data/portfolioData.ts` — Single editable source for personal info, hero/about copy, skills, projects, education, and journey milestones
- `src/components/Header.tsx` — Sticky editorial navigation bar with active link states and accessible mobile menu
- `src/components/Reveal.tsx` — Reduced-motion-aware scroll reveal wrapper
- `src/components/ProjectPreview.tsx` — Honest SVG/CSS project previews
- `src/components/Modals.tsx` — Project details modal and native HTML/CSS Resume preview + PDF download modal
- `src/App.tsx` — Main page sections (`#home`, `#about`, `#work`, `#skills`, `#education`, `#contact`, footer)

---

## Running Locally

```bash
npm install
npm run dev
npm run build
```
