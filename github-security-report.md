# GitHub Repository Security & File Audit Report

**Repository**: `https://github.com/dushyantbusa-gif/my-portfolio-website-`
**Visibility**: Public (`default_branch: main`, `has_pages: false`, `archived: false`, `fork: false`, `license: none`)
**Live Site**: `https://dushyant-busa.ai.studio` (Google AI Studio hosting retained)
**Audit Date**: 2027-01-02

---

## 1. Complete Repository File Inventory

### Currently on GitHub (`main` branch) & Local Workspace
| Path | Type / Size | Classification | Notes |
|---|---|---|---|
| `.env.example` | Config (`445 B`) | **A. Safe to keep public** | Contains placeholder values only (`MY_GEMINI_API_KEY`, `MY_APP_URL`). No real secrets. |
| `.gitignore` | Config (`73 B` on GitHub; tightened locally) | **A. Safe to keep public** | Updated locally to block `.env*`, logs, temp/backup files, private keys/certs, OS and IDE metadata. |
| `DESIGN.md` | Docs (`3,327 B` on GitHub) | **A. Safe to keep public** | Design system documentation. |
| `README.md` | Docs (`2,669 B` on GitHub) | **A. Safe to keep public** | Project overview and local run instructions. |
| `index.html` | Source (`4,575 B` on GitHub; updated locally) | **A. Safe to keep public** | Entry HTML; local copy includes single CSP & Referrer-Policy meta tags. |
| `metadata.json` | Platform config (`358 B`) | **D. Review before removing (keep)** | Required AI Studio metadata (name, description, capabilities). Contains no secrets. |
| `package.json` | Config (`887 B`) | **A. Safe to keep public** | Contains unused starter deps (`@google/genai`, `express`, `dotenv`, `@types/express`) noted under Optional Cleanup. |
| `bun.lock` | Lockfile (`69,659 B`, local) | **A. Safe to keep public** | Dependency lockfile used by `bun audit`. |
| `tsconfig.json` | Config (`561 B`) | **A. Safe to keep public** | TypeScript compiler configuration. |
| `vite.config.ts` | Config (`1,476 B` on GitHub; updated locally) | **A. Safe to keep public** | Vite build config (`sourcemap: false` + local dev/preview headers). |
| `public/Dushyant_Busa_Resume.pdf` | Public asset (`179,471 B`) | **A. Safe to keep public** | Intentional public resume PDF (kept untouched). |
| `public/assets/aistudio/Dushyant_Busa_Resume_Updated_635b8f42.pdf` | Public asset (`179,471 B`) | **C. Optional cleanup** | Byte-for-byte duplicate of `public/Dushyant_Busa_Resume.pdf` (same SHA-256 `909ac770...2012a`). Kept untouched until approved for removal. |
| `public/og-image.svg` | Public asset (`1,297 B`) | **A. Safe to keep public** | Social sharing preview image. |
| `public/robots.txt` | Public asset (`23 B`) | **A. Safe to keep public** | Crawler instructions. |
| `src/App.tsx` | Source | **A. Safe to keep public** | Main portfolio page. |
| `src/main.tsx` | Source (`159 B`) | **A. Safe to keep public** | React entry point. |
| `src/index.css` | Source (`2,498 B`) | **A. Safe to keep public** | Tailwind v4 theme and styles. |
| `src/data/portfolioData.ts` | Source | **A. Safe to keep public** | Public profile, skills, projects, education, milestones. |
| `src/components/Header.tsx` | Source (`4,680 B`) | **A. Safe to keep public** | Navigation header. |
| `src/components/Modals.tsx` | Source | **A. Safe to keep public** | Project details & native resume preview modals. |
| `src/components/ProjectPreview.tsx` | Source | **A. Safe to keep public** | Honest schematics & safe `imageSrc` rendering. |
| `src/components/Reveal.tsx` | Source (`1,127 B`) | **A. Safe to keep public** | Reduced-motion-aware scroll reveal wrapper. |
| `src/utils/safeUrl.ts` | Source (`1,912 B`, local new file) | **A. Safe to keep public** | URL/anchor validation helper (ready to push to GitHub). |
| `github-security-report.md` | Docs (local new file) | **A. Safe to keep public** | This audit report (contains zero secret values). |

### Local-Only Ignored / Platform Directories (Not on GitHub)
- `node_modules/` — Ignored by `.gitignore`.
- `dist/` — Ignored by `.gitignore` (production build output, `0` `.map` files).
- `.aistudio/` — Local AI Studio session/artifact directory (not pushed to GitHub).

---

## 2. Sensitive Files Found

- **Active workspace & GitHub `main` branch**: **None found.** No `.env`, `.env.local`, `.env.production`, private keys (`.pem`, `.key`, `.p12`, `.pfx`), service account JSONs, password files, backup files, or debug logs exist.
- **Note on public contact details**: Email (`dusyantbusa@gmail.com`) and phone (`9510329185`) are intentionally published as part of a personal resume/portfolio. Confirm you are comfortable keeping your phone number public on GitHub and inside the public resume PDF.

---

## 3. Files Safe to Keep Public vs Recommended for Removal

- **Safe to keep public (Category A)**: All `src/` files, `index.html`, `package.json`, `bun.lock`, `tsconfig.json`, `vite.config.ts`, `DESIGN.md`, `README.md`, `.gitignore`, `.env.example`, `public/Dushyant_Busa_Resume.pdf`, `public/og-image.svg`, `public/robots.txt`, `github-security-report.md`.
- **Should be removed from public repository (Category B)**: **None found.**
- **Optional cleanup (Category C)**:
  - `public/assets/aistudio/Dushyant_Busa_Resume_Updated_635b8f42.pdf` (exact duplicate of `public/Dushyant_Busa_Resume.pdf`; safe to remove only after confirming AI Studio doesn't require the upload reference).
  - Unused starter dependencies in `package.json`: `@google/genai`, `express`, `dotenv`, `@types/express` (none are bundled into `dist/`).
- **Review before removing (Category D)**:
  - `metadata.json` — Keep for Google AI Studio platform compatibility.
  - `.env.example` — Keep placeholder file only (contains no real secrets).

---

## 4. Git History Findings

- **Branches**: `main` only.
- **Tags**: None (`[]`).
- **Commits inspected via GitHub API**: All `4` commits on `main`:
  1. `052ebff` (`2026-11-29`) — `Initial commit` (`1` file, `0` flagged, `0` secret hits).
  2. `42111c6` (`2026-11-29`) — `feat: initialize portfolio project with React and Vite` (`22` files, `0` flagged, `0` secret hits). **Added binary `public/Dushyant_Busa_Portfolio_Source.zip` and `public/assets/aistudio/Dushyant_Busa_Resume_Updated_635b8f42.pdf`.**
  3. `cffad74` (`2026-12-05`) — `perf: improve accessibility and performance` (`14` files, `0` flagged, `0` secret hits). **Removed `public/Dushyant_Busa_Portfolio_Source.zip`.**
  4. `615b4ac` (`2026-12-31`) — `change design Ui-Ux` (`18` files, `0` flagged, `0` secret hits). Removed 6 unused `src/components/react-bits/*` files and `src/assets/images/hero_frontend_developer_setup_1795845253020.jpg`.
- **Deleted historical binary archive inspection (`42111c6:public/Dushyant_Busa_Portfolio_Source.zip`) — PASS**:
  - Fetched read-only directly into memory from GitHub (`725,487 bytes`, valid PKZIP signature `504b0304`, CRC integrity `OK`, `22` entries). Nothing was extracted to disk or restored to the repository.
  - Contents: `.env.example` (`445 B`, placeholder keys `GEMINI_API_KEY`, `APP_URL` only), `vite.config.ts`, `.gitignore`, `index.html`, `package.json`, `tsconfig.json`, `metadata.json`, `README.md`, `DESIGN.md`, `bun.lock`, `src/index.css`, `src/main.tsx`, `src/App.tsx`, 6 removed `src/components/react-bits/*.tsx` files, `src/assets/images/hero_frontend_developer_setup_1795845253020.jpg`, `src/data/portfolioData.ts`, and an earlier `public/assets/aistudio/Dushyant_Busa_Resume_Updated_635b8f42.pdf` (`27,896 B`).
  - **Flagged sensitive filenames**: `0`
  - **Secret pattern matches**: `0` (no API keys, tokens, passwords, real `.env` files, or private certificates).
  - **Action required**: None — no credential rotation or Git history rewrite is needed.

---

## 5. Secret Scanning Results

| Scan | Status | Evidence |
|---|---|---|
| TruffleHog / Gitleaks | **NOT VERIFIED** | Neither tool is installed in this container. |
| Custom regex secret scan (`src/`, `public/`, configs, `dist/`) | **PASS** | `0` API keys, tokens, JWTs, private keys, Firebase/Supabase credentials, or `GEMINI_API_KEY` values found. |
| Public GitHub commit patch scan (`4` commits) | **PASS** | `0` secret pattern hits across added lines in all 4 commits. |
| Local `.env*` file check | **PASS** | Only `.env.example` placeholder exists. |
| Deleted historical ZIP contents (`42111c6`) | **PASS** | Inspected read-only in memory (`22` entries, CRC `OK`): `0` sensitive filenames, `0` secret matches, `.env.example` placeholder only (`445 B`). |

---

## 6. `.gitignore` Improvements

Updated `/.gitignore` (preserving all required project & AI Studio files) to exclude:
- Dependencies & build artifacts: `node_modules/`, `dist/`, `build/`, `coverage/`
- Secrets/env files: `.env`, `.env.*`, `!.env.example`
- Logs & temp/backup files: `*.log`, `*.tmp`, `*.bak`
- Private keys & certificates: `*.pem`, `*.key`, `*.p12`, `*.pfx`
- OS & editor metadata: `.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/`

---

## 7. GitHub Actions Security Findings

- **Status**: **NOT APPLICABLE** — `.github/workflows` returned HTTP `404` (no GitHub Actions workflows exist in the repository).

---

## 8. Dependency Findings

- **Audit command**: `bun audit` (matched `bun.lock`)
- **Status**: **PASS**
- **Result**: `0` vulnerabilities found across `265` packages.
- **Note**: `@google/genai`, `express`, `dotenv`, and `@types/express` remain listed in `package.json` from the starter template, but are not imported by any file in `src/` and are excluded from `dist/`.

---

## 9. Files Modified or Removed

- **Modified**: `.gitignore` (tightened exclusion rules).
- **Created**: `github-security-report.md` (this report).
- **Removed**: None (no unsafe or unauthorized files removed; public resume PDF kept untouched).

---

## 10. Remaining Risks & Recommendations

1. **GitHub secret scanning / Gitleaks**: TruffleHog and Gitleaks are not installed in this container (`NOT VERIFIED`). Consider enabling free GitHub **Secret Scanning**, **Push Protection**, and **Dependabot alerts** under *Settings → Code security*.
2. **Unpublished local changes**: Latest hardening fixes (`src/utils/safeUrl.ts`, `index.html` single CSP & Referrer-Policy, `vite.config.ts` `sourcemap: false`, tightened `.gitignore`, and this report) are in your local workspace only — **nothing has been pushed or deployed**.
3. **No LICENSE file**: The repository currently has no open-source license (`license: null`). Consider adding a short `LICENSE` or copyright note if desired.
4. **Google AI Studio hosting headers**: Managed static hosting on `https://dushyant-busa.ai.studio` does not emit HTTP-only headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `Permissions-Policy`, HTTP `Content-Security-Policy`, `frame-ancestors`). Meta CSP and Referrer-Policy are enforced in `index.html` instead.
5. **External project link**: `Darshan-University-3D-Map-` returns HTTP `404` until made public (`github.com/dushyantbusa-gif` and `my-portfolio-website-` return `200`).
