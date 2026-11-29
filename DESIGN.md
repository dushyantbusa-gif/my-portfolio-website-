# DESIGN.md — Linear & Vercel Dark Charcoal & Lavender Precision System
> Primary Design System Reference adapted from `VoltAgent/awesome-design-md` for **Dushyant Narendrabhai Busa** (`Frontend Developer | AI Creative Technologist`), paired with `DavidHDev/react-bits` interactive motion primitives.

---

## 1. Visual Theme & Atmosphere

- **Aesthetic Direction**: Linear & Vercel-inspired Dark Charcoal Precision with Lavender & Purple Accents.
- **Mood & Posture**: Deep charcoal depth (`#08080C`), crisp `1px` structural hairline grids (`#232334`), subtle glassmorphism overlays, and directional radial lavender spotlight illumination (`rgba(167, 139, 250, 0.16)`) that responds to cursor proximity.
- **Authenticity Philosophy**: Built specifically for **Dushyant Narendrabhai Busa** (BCA 2nd Year Student at Darshan University, Rajkot, Gujarat, India). Presents genuine technical skills (`HTML`, `CSS`, `JavaScript`, `C`, `Java`), AI creative capabilities (`AI Image Generation`, `AI Video Generation`, `AI-Assisted Creative Workflows`), verified academic milestones, and direct access to his official PDF Resume.

---

## 2. Color Palette & Roles (60-30-10 Allocation)

### 60% Dominant Neutral Canvas
| Semantic Token | Hex / Value | Functional Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#08080C` | Primary page background (Deep Charcoal Obsidian) |
| `--bg-surface` | `#0F0F16` | Primary section & card resting surface (Dark Charcoal Slate) |

### 30% Structural Surfaces, Glassmorphism & Typography
| Semantic Token | Hex / Value | Functional Role |
| :--- | :--- | :--- |
| `--bg-elevated` | `#161622` | Elevated interactive card surface & control bar |
| `--bg-glass` | `rgba(15, 15, 22, 0.78)` | Sticky glassmorphic top navigation & modal backdrop |
| `--border-hairline` | `#232334` | Default `1px solid` structural card & grid divider |
| `--border-highlight` | `#3B3654` | Hover / active lavender-tinted hairline border state |
| `--text-primary` | `#FAFAFA` | Display headlines, card titles, primary values |
| `--text-secondary` | `#A1A1AA` | Body prose, project & skill descriptions |
| `--text-muted` | `#71717A` | Unboxed inline metadata, timestamps, middle-dot separators |

### 10% Lavender & Purple Focal Accent Budget
| Semantic Token | Hex / Value | Functional Role |
| :--- | :--- | :--- |
| `--accent-primary` | `#A78BFA` | Electric Lavender — primary highlights, active tabs, focus rings |
| `--accent-secondary` | `#8B5CF6` | Rich Purple — primary CTA buttons, interactive badges & gradients |
| `--spotlight-radial` | `rgba(167, 139, 250, 0.17)` | React Bits `SpotlightCard` radial cursor illumination |

---

## 3. Typography Rules (The 2+1 Font System)

- **Display & UI Sans (`--font-sans`)**: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif`
  - **Hero Display**: `clamp(2.25rem, 4vw, 3.65rem)`, line-height `1.08`, letter-spacing `-0.035em`, weight `700`, `text-wrap: balance`.
  - **Section Heading (H2)**: `clamp(1.65rem, 2.5vw, 2.25rem)`, line-height `1.15`, letter-spacing `-0.025em`, weight `600`.
  - **Card Title (H3)**: `1.125rem` (`18px`), line-height `1.35`, letter-spacing `-0.015em`, weight `600`.
  - **Body Prose**: `0.9375rem` (`15px`) to `1rem` (`16px`), line-height `1.65`, weight `400`.
- **Technical & Tabular Monospace (`--font-mono`)**: `'JetBrains Mono', monospace`
  - Used for academic percentile ranks (`91.91`, `88.61`), graduation years (`2028`), contact details, and `DecryptedText` kickers.
  - Always enforce `font-variant-numeric: tabular-nums`.

---

## 4. Component Stylings & React Bits Integration

- **React Bits `SplitText` & `DecryptedText`**:
  - `SplitText`: Staggered spring reveal for Dushyant Narendrabhai Busa's hero introduction.
  - `DecryptedText`: Cryptographic scramble reveal for the role title (`FRONTEND DEVELOPER · AI CREATIVE TECHNOLOGIST`).
- **React Bits `SpotlightCard` & `TiltedCard`**:
  - Tracks local cursor coordinates to render a radial lavender glow across card surfaces and `1px` borders while applying smooth 3D perspective tilt (`rotateX`, `rotateY`).
- **React Bits `Magnet` Controls**:
  - Wraps primary CTAs (`Download Resume`, `View Resume`, `Contact Me`) with magnetic pointer attraction.
- **React Bits `AnimatedList`**:
  - Powers the Education & Academic Milestones timeline and editable Projects showcase with smooth layout animations.
- **React Bits Canvas Backgrounds (`Aurora` & `Interactive Squares`)**:
  - GPU-accelerated HTML5 Canvas backdrop tinted with subtle lavender and purple illumination, user-switchable in real time.

---

## 5. Responsive & Accessibility Guardrails

- **Responsive Breakpoints**: Tested across Android smartphones (`360px–430px`), tablets (`768px–1024px`), laptops, and wide desktop monitors (`1440px+`) with zero horizontal overflow.
- **Compositor-Only Motion**: Animates only `transform` and `opacity` for locked 60fps/120Hz smoothness.
