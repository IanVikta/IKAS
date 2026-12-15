# Execution Task Breakdown (Staged Build Plan)

Each stage below is designed to be executed, verified, and reported cleanly before moving to the next. **No code will be written until Phase 1 & 2 are approved.**

---

## Stage 1 — Project Scaffold & Design System Foundation *(Completed)*
- [x] Initialize Vite + React + TypeScript project in `c:\laragon\www\IKAS` (preserving `IKAS PROFILE.pdf`, `Master prompt.md`, and `docs/`).
- [x] Install core dependencies only: `tailwindcss`, `@tailwindcss/vite`, `react-router-dom`, `framer-motion`, `lucide-react`, `react-hook-form`, `zod`, `@hookform/resolvers`.
- [x] Configure Google Fonts (`Plus Jakarta Sans` + `Inter`) in `index.html`.
- [x] Define brand colour tokens, typography classes, and base editorial styles in `src/styles/index.css`.
- [x] Create `src/data/siteConfig.ts` with centralized brand config, navigation links, and clearly marked contact placeholders.
- [x] Verify dev server starts cleanly (`npm run dev`) with zero TypeScript or console errors.

## Stage 2 — Brand Assets, Layout Shell & Core Components *(Completed)*
- [x] Integrate official IKAS logo assets (`IKAS colored.png` & `IKAS white.png`, `600x300`) preserving exact proportions and colours.
- [x] Build architectural editorial placeholder image component (`EditorialImage`) ready for drop-in photography replacement.
- [x] Build reusable common components: `BrandLogo`, `Container`, `Button`, `SectionHeading`, `EditorialImage`, `IconBox`, `Reveal`, `SeoHead`, `PageHero`, `CtaBanner`.
- [x] Build navigation & layout shell: `Navbar` (sticky desktop), `MobileDrawer` (smooth Framer Motion, zero overflow), `Footer`, `Breadcrumbs`, `FloatingWhatsApp` (config-gated), `ScrollToTop`, `MainLayout`.
- [x] Configure `App.tsx` with lazy-loaded routes for all 6 pages + 404 route and scroll-to-top/hash restoration.

## Stage 3 — Homepage Implementation & Design Review Checkpoint *(Completed — Awaiting Review)*
- [x] Populate `src/data/homeData.ts` from verified `IKAS PROFILE.pdf` content.
- [x] Build all 10 Homepage sections matching `docs/03-HOMEPAGE-WIREFRAME-AND-UX.md`:
  - Sticky Navbar, Hero, Company Introduction, 4 Services Grid, Why Choose IKAS, 6-Stage Service Approach, IKAS Events Spotlight (dark editorial band), Quality Assurance, Final CTA, Footer.
- [x] Verify TypeScript typecheck and production build cleanly.
- [ ] **Review Checkpoint:** Client visual & copy sign-off on Homepage before building remaining 5 pages (Stage 4).

## Stage 4 — Remaining 5 Pages *(Completed)*
- [x] **Page 2: About Us (`/about`)** — `aboutData.ts` + Intro, Vision/Mission, 8 Core Values, 6-tier Management Structure, People & Commitment.
- [x] **Page 3: Our Services (`/services`)** — `servicesData.ts` + IKAS Home (13 items), IKAS Corporate (12 sectors), IKAS Events overview (17 event types), IKAS Facility Support (accurate framing).
- [x] **Page 4: IKAS Events (`/events`)** — `eventsData.ts` + distinct editorial presentation, 3 planning/coordination/management pillars, Before/During/After 3-phase venue cleaning model, 17 supported event types.
- [x] **Page 5: Our Approach (`/approach`)** — `approachData.ts` + Swiss-editorial 6-stage process, 10 QA practices, 9 Staff expectations.
- [x] **Page 6: Contact Us (`/contact`)** — `EnquiryForm` (`React Hook Form` + `Zod` + honeypot + `?service=` pre-selection + loading/success/error states) + `contactApi.ts` + Contact info panel.

## Stage 5 — Quality Assurance, Accessibility & SEO Audit *(Completed)*
- [x] Verify all 6 pages + 404 route, single `<h1>` per page, semantic landmarks, and zero `console.log` across all 46 source files (0 issues).
- [x] Verify all internal routes and hash anchors resolve cleanly (`/`, `/about`, `/services#...`, `/events#venue-support`, `/approach`, `/contact?service=...`).
- [x] Verify contact form validation (`React Hook Form` + `Zod`), honeypot + submit-time anti-spam guard, and zero exposed frontend credentials.
- [x] Verify page-specific `<title>`, meta descriptions, Open Graph tags, `Organization` JSON-LD, `public/robots.txt`, and `public/sitemap.xml`.

## Stage 6 — Production Build & Deployment Preparation *(Completed — Ready for Assets & Launch Approval)*
- [x] Run `npm run typecheck` and `npm run build` to verify clean production bundle.
- [x] Provide `.env.example`, `vercel.json` (SPA rewrites + security headers), and `docs/06-DEPLOYMENT-GUIDE.md`.
- [ ] **Awaiting Client Assets & Approval:** Supply final photography, official Kampala contact details, CEO name/portrait, domain, and form endpoint before public deployment.
