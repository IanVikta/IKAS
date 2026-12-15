# Phase 1: Technical Architecture & 6-Page Specification

## 1. Technology Stack (Lean & Strict)

- **Framework:** React 19 + Vite (TypeScript)
- **Styling:** Tailwind CSS (CSS custom properties for brand tokens)
- **Routing:** `react-router-dom` (with `React.lazy` route-based code splitting + scroll-to-top / hash anchor handling)
- **Motion:** `framer-motion` (wrapped in `<MotionConfig reducedMotion="user">`)
- **Icons:** `lucide-react`
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`

No bloated UI libraries, no jQuery, no unused dependencies.

---

## 2. Project Directory Structure

```text
src/
  assets/
    brand/           # Official IKAS logo assets (light/dark)
    images/          # Optimised editorial photography (unique per section)
  components/
    common/          # Button, Container, SectionHeading, EditorialImage, IconBox, Reveal, SeoHead
    navigation/      # Navbar, MobileDrawer, Footer, Breadcrumbs, FloatingWhatsApp
    sections/        # PageHero, SplitFeature, ProcessTimeline, CtaBanner
    services/        # ServiceCard, ServiceDetailSection, EventPhaseGrid
    forms/           # EnquiryForm
  data/
    siteConfig.ts    # Brand info, nav links, contact placeholders, feature flags (WhatsApp, form endpoint)
    homeData.ts      # Homepage copy & structured lists
    aboutData.ts     # Intro, Vision, Mission, 8 Core Values, Management Structure, Commitment
    servicesData.ts  # IKAS Home, Corporate, Events, Facility Support
    eventsData.ts    # Planning, Coordination, Management, Supported Events, Before/During/After model
    approachData.ts  # 6-stage process, 10 QA practices, 9 Staff expectations
  hooks/
    useScrollPosition.ts
    useDocumentTitle.ts
  layouts/
    MainLayout.tsx   # Sticky Navbar + <Outlet /> + Footer + FloatingWhatsApp (when configured)
  pages/
    Home/            # HomePage.tsx + focused homepage section components
    About/           # AboutPage.tsx
    Services/        # ServicesPage.tsx
    Events/          # EventsPage.tsx
    Approach/        # ApproachPage.tsx
    Contact/         # ContactPage.tsx
    NotFound/        # NotFoundPage.tsx (clean 404 fallback)
  styles/
    index.css        # Tailwind imports + IKAS design tokens + typography defaults
  utils/
    cn.ts            # Lightweight className merge helper
    contactApi.ts    # Environment-driven form submission adapter (no hardcoded secrets)
  App.tsx
  main.tsx
public/
  robots.txt
  sitemap.xml
```

---

## 3. Page-by-Page Specifications

### Page 1: Home (`/`)
- 10 sections as wireframed in `docs/03-HOMEPAGE-WIREFRAME-AND-UX.md`.

### Page 2: About Us (`/about`)
- PageHero with breadcrumb (`Home / About Us`)
- Company Introduction (editorial split with authentic photography)
- Vision & Mission (side-by-side high-contrast architectural blocks)
- Core Values (refined 2×4 editorial numbered grid for all 8 values)
- Management Structure (clean visual org hierarchy: Managing Director → Operations & Facility Manager / Events Manager → Facility Supervisors / Event Coordinators → Team Leaders → Cleaning, Facility & Event Staff)
- Our People & Standards (summary + link to `/approach`)
- Our Commitment (editorial statement from Page 15 of profile) + Quote CTA

### Page 3: Our Services (`/services`)
- PageHero + sticky or clean jump-links (`#ikas-home`, `#ikas-corporate`, `#ikas-events`, `#ikas-facility-support`)
- **A. IKAS Home:** Full 13-item residential cleaning & housekeeping grid + flexible schedule badges (One-time, Weekly, Biweekly, Monthly) + Quote CTA.
- **B. IKAS Corporate:** 12 target sectors cleanly structured + contract options (Daily, Weekly, Monthly, Long-term) + Quote CTA.
- **C. IKAS Events:** Overview of Planning, Coordination, Management + 17 supported event types (including Kukyala, Kwanjula, Introduction ceremonies, Corporate conferences, etc.) + prominent CTA to dedicated `/events` page.
- **D. IKAS Facility Support:** All 12 areas presented transparently in line with the profile's positioning (core support + partner-coordinated / expanding solutions; no overclaiming).

### Page 4: IKAS Events (`/events`)
- Distinct elevated editorial aesthetic within the IKAS brand (rich `#080808` hero & accent bands paired with crisp `#FFFFFF` and `#EE306F`).
- 4 Core Pillars:
  1. Event Planning (10 services)
  2. Event Coordination (11 services)
  3. Event Management (11 services)
  4. Venue Cleaning & Support (highlighted as IKAS's unique single-provider advantage)
- Interactive/structured **Before / During / After the Event** 3-column operational model (7 / 6 / 7 deliverables).
- Supported Events Directory (Social & Traditional Ceremonies vs. Corporate & Institutional Events).
- Event Enquiry CTA (`/contact?service=events`).

### Page 5: Our Approach (`/approach`)
- 6-Stage Operational Process (`01 ASSESS` → `06 FOLLOW-UP`) with clear step descriptions.
- Quality Assurance Framework (all 10 verified QA practices from Page 10 of profile).
- Our Personnel & Professional Standards (all 9 staff expectations from Page 11 of profile: uniforms, ID, SOPs, privacy, confidentiality, safety, incident reporting).
- Quote CTA.

### Page 6: Contact Us (`/contact`)
- Supports `?service=` query parameter so CTAs from specific service sections pre-select the dropdown!
- **Enquiry Form (`React Hook Form` + `Zod`):**
  - Full Name (required, min 2 chars)
  - Email Address (required, valid email)
  - Phone Number (required, Ugandan & international format friendly validation)
  - Service Required dropdown: `Residential Cleaning`, `Corporate Cleaning`, `Event Planning and Management`, `Facility Support`, `Other Enquiry`
  - Message (required, min 10 chars)
  - Hidden honeypot field (`companyWebsite`) + minimum submit-time guard for lightweight client-side spam protection
  - States: idle, submitting (spinner + disabled button), success confirmation panel, error retry banner
  - Submits to `import.meta.env.VITE_CONTACT_FORM_ENDPOINT` (with clear dev-mode preview notice when unconfigured; zero secrets in frontend code)
- **Contact Information Panel:** Clearly labelled placeholders for Kampala address, phone, email, business hours, social links, and WhatsApp CTA (driven from `src/data/siteConfig.ts` so updating one file updates the entire site).

---

## 4. SEO, Accessibility & Performance Architecture

- **SEO:** Dynamic per-page `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:type`, `og:image`), canonical tag (once domain is supplied), JSON-LD `Organization` / `LocalBusiness` structured data (strictly verified fields only), `public/robots.txt`, `public/sitemap.xml`.
- **Accessibility:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), single `<h1>` per page, keyboard-accessible mobile drawer with `Escape` close & focus management, `aria-label`s, visible focus rings, WCAG AA contrast.
- **Core Web Vitals:** Route-level `React.lazy` + `Suspense`, explicit aspect-ratio boxes on all images (zero CLS), `loading="lazy"` below the fold, `fetchPriority="high"` on LCP hero image, selective Framer Motion.
