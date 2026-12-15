# Phase 1–2: Visual Design System

**Creative Direction:** Premium Corporate + Modern Editorial Design  
**Design Ethos:** Architectural restraint, confident editorial typography, generous whitespace, authentic photography, crisp rules/hairlines, zero generic SaaS gradients or glassmorphism clutter.

---

## 1. Colour Tokens (Extracted from Official `IKAS PROFILE.pdf` + Master Prompt)

| Token Name | Hex Value | Source & Usage |
| :--- | :--- | :--- |
| `--color-brand-primary` | `#EE306F` *(confirm vs `#D14870`)* | Extracted directly from `IKAS PROFILE.pdf` (67 vector occurrences). Primary CTA buttons, active nav indicators, key icons, subtle editorial rules. |
| `--color-brand-hover` | `#D14870` | Master Prompt reference sample; used for hover states and deeper magenta accents. |
| `--color-brand-deep` | `#B81D52` | High-contrast magenta for small inline links on white (exceeds WCAG AA 4.5:1). |
| `--color-brand-tint` | `#FEEEF4` | Extracted from `IKAS PROFILE.pdf` (7 occurrences). Subtle pill badges, soft callout highlights, icon containers. |
| `--color-ink-black` | `#080808` | Master Prompt brand black. Hero/section display headings, dark editorial bands (Events Spotlight, Final CTA), Footer background. |
| `--color-ink-charcoal` | `#2B2B2B` | Extracted from `IKAS PROFILE.pdf` (50 occurrences). Primary body copy on light backgrounds (softens contrast fatigue while staying crisp). |
| `--color-ink-muted` | `#5C5C5C` | Secondary captions, metadata, labels, muted sub-copy. |
| `--color-surface-white` | `#FFFFFF` | Primary page canvas, sticky navbar, high-contrast cards. |
| `--color-surface-neutral` | `#F7F5F5` | Master Prompt light neutral. Alternating editorial bands, service cards, subtle section contrast. |
| `--color-border-subtle` | `#E6E2E2` | Crisp 1px hairlines, dividers, table/grid separators. |
| `--color-border-dark` | `#242424` | Hairline dividers inside dark (`#080808`) sections and footer. |

**Strict Colour Rule:** No unrelated corporate blues, greens, oranges, or purples as primary colours. Semantic status colours (form error/success) will remain understated and restricted to validation states only.

---

## 2. Typography System

**Font Pair (Google Fonts, preconnected & self-hosted/subset-optimised):**
- **Display & Headings:** `Plus Jakarta Sans` (Weights: `500`, `600`, `700`, `800`) — geometric clarity with refined editorial poise. *(Alternative: `Manrope` if preferred.)*
- **Body & UI:** `Inter` (Weights: `400`, `500`, `600`) — high legibility across dense service lists and mobile viewports.

### Type Scale (Fluid Responsive)
| Role | Desktop | Mobile | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | `clamp(2.75rem, 4.8vw, 4.5rem)` | `2.5rem` (40px) | `800` | `1.04` | `-0.03em` |
| **Section Title (H2)** | `clamp(2rem, 3.2vw, 3rem)` | `1.875rem` (30px) | `700` | `1.12` | `-0.025em` |
| **Subsection (H3)** | `1.5rem` (24px) | `1.25rem` (20px) | `700` | `1.25` | `-0.015em` |
| **Card Title (H4)** | `1.25rem` (20px) | `1.125rem` (18px) | `600` | `1.3` | `-0.01em` |
| **Lead / Intro Copy** | `1.125rem`–`1.25rem` | `1rem` | `400` | `1.65` | `0` |
| **Body Default** | `1rem` (16px) | `0.9375rem` (15px) | `400` | `1.65` | `0` |
| **Eyebrow / Overline** | `0.75rem` (12px) | `0.75rem` | `600` | `1.2` | `+0.14em` (UPPERCASE) |

---

## 3. Layout Grid, Spacing & Geometry

- **Max Container Width:** `1280px` (`max-w-7xl`) with horizontal padding `px-5 sm:px-8 lg:px-12`.
- **Vertical Section Rhythm:** `py-20 lg:py-28` (generous breathing room; never cramped).
- **Border Radius (Restrained Editorial):**
  - Buttons & inputs: `rounded-sm` (`4px`) or sharp-editorial `rounded` (`6px`) — avoiding bubbly pill-everything SaaS aesthetics.
  - Photography frames & cards: `rounded-sm` (`4px`) with clean edges and crisp framing.
- **Shadows:** Minimal and architectural (`0 12px 32px -16px rgba(8,8,8,0.12)` on hover only); rely primarily on background tonal shifts (`#FFFFFF` ↔ `#F7F5F5` ↔ `#080808`) and `1px` hairline borders.

---

## 4. Motion & Interaction Guidelines (Framer Motion)

- **Principle:** Selective, calm, purposeful. Never animate every text block or icon.
- **Timing Curve:** Editorial ease `[0.22, 1, 0.36, 1]` (smooth deceleration), durations `0.45s`–`0.65s`.
- **Allowed Animations:**
  - Subtle vertical reveal (`y: 20 → 0`, `opacity: 0 → 1`, `viewport={{ once: true, amount: 0.2 }}`) on major section headers and editorial blocks.
  - Gentle image scale (`scale: 1 → 1.03`, `duration: 0.5s`) on service card hover.
  - Smooth mobile navigation drawer slide/fade.
  - Crisp button hover transitions (background + arrow nudge).
- **Accessibility:** Wrap app in `<MotionConfig reducedMotion="user">` so all motion respects OS reduced-motion preferences automatically.

---

## 5. Core Reusable Component Inventory

- **Navigation (`src/components/navigation/`):** `Navbar`, `NavLinkItem`, `MobileDrawer`, `Footer`, `Breadcrumbs`, `FloatingWhatsApp` (config-gated).
- **Common (`src/components/common/`):** `Container`, `Button` (variants: `primary`, `secondary`, `outline`, `ghost`, `dark`), `SectionHeading` (eyebrow + title + optional lead + alignment), `IconBox`, `EditorialImage` (enforces aspect ratios, lazy loading, subtle hover zoom), `Reveal` (Framer Motion wrapper).
- **Sections (`src/components/sections/`):** `PageHero` (for inner pages), `SplitFeature` (asymmetrical image + editorial text), `ProcessTimeline` (6-stage horizontal/vertical), `CtaBanner` (high-contrast conversion band).
- **Services (`src/components/services/`):** `ServiceCard`, `ServiceDetailBlock`, `EventPhaseGrid` (Before / During / After).
- **Forms (`src/components/forms/`):** `EnquiryForm` (React Hook Form + Zod + honeypot + loading/success/error states).
