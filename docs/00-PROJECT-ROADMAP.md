# IKAS Website — Master Project Roadmap

**Client:** IKAS Integrated Facility Solutions Ltd  
**Tagline:** *Clean Spaces. Exceptional Service.*  
**Creative Direction:** Premium Corporate + Modern Editorial Design  
**Status:** Stages 1–6 Complete — Ready for Final Photography, Official Contact Details & Launch Approval

---

## Documentation Index

All project planning and execution instructions are split into focused files to keep work modular and context-efficient:

| File | Purpose |
| :--- | :--- |
| `docs/00-PROJECT-ROADMAP.md` | Master index, phases, workflow rules, and model recommendations |
| `docs/01-DISCOVERY-AND-CONTENT-AUDIT.md` | Verified content from `IKAS PROFILE.pdf`, strict content rules, and missing assets/info register |
| `docs/02-DESIGN-SYSTEM.md` | Extracted brand colours, typography, spacing, motion rules, and component inventory |
| `docs/03-HOMEPAGE-WIREFRAME-AND-UX.md` | Desktop/tablet/mobile homepage wireframe, editorial layout rhythm, and photography direction |
| `docs/04-TECHNICAL-ARCHITECTURE-AND-PAGES.md` | React + Vite + TypeScript stack, folder structure, routing, SEO, security, and 6-page specs |
| `docs/05-EXECUTION-TASKS.md` | Step-by-step build stages, acceptance criteria, QA checklist, and deployment prep |

---

## Development Phases

- [x] **Phase 1 — Discovery & Planning** *(Current — pending your approval)*
  - Workspace & `IKAS PROFILE.pdf` audit completed
  - Official brand colours extracted from the InDesign PDF
  - Information architecture, design system, homepage wireframe, and execution plan drafted
  - Missing assets & client confirmations documented
- [ ] **Phase 2 — UI/UX Design Sign-off**
  - Review and approve Design System (`02-DESIGN-SYSTEM.md`) and Homepage Wireframe (`03-HOMEPAGE-WIREFRAME-AND-UX.md`)
  - Confirm logo asset, brand magenta shade, photography approach, and placeholder strategy
- [ ] **Phase 3 — Frontend Development**
  - Stage 3.1: Vite + React + TypeScript + Tailwind CSS setup & design tokens
  - Stage 3.2: Layout shell (Navbar, Mobile Drawer, Footer, Page Shell, Reusable UI components)
  - Stage 3.3: Homepage implementation (Desktop, Tablet, Mobile) + review checkpoint
  - Stage 3.4: Remaining 5 pages (About Us, Our Services, IKAS Events, Our Approach, Contact Us)
- [ ] **Phase 4 — Interactions & Functionality**
  - Contact enquiry form (`React Hook Form` + `Zod` validation, honeypot spam protection, backend/form-service adapter)
  - Selective Framer Motion transitions with `prefers-reduced-motion` support
  - WhatsApp floating CTA (gated until official number is supplied)
- [ ] **Phase 5 — Quality Assurance**
  - Cross-viewport visual & responsive testing (Mobile 375px, Tablet 768px, Desktop 1440px)
  - Console errors, broken links, route handling, accessibility (WCAG AA), SEO metadata, Core Web Vitals
- [ ] **Phase 6 — Deployment Preparation**
  - Verified production build (`npm run build`)
  - `.env.example`, form integration guide, domain/DNS checklist, deployment guide (no public deployment without approval)

---

## Recommended Model Switching Guide (Per Master Prompt §15)

Model selection is controlled manually via Antigravity's model selector. Recommended usage by stage:

1. **Planning & Architecture (Phase 1–2):** Gemini 4 Neon (High)
2. **Independent Creative & Technical Review (End of Phase 1/2):** Gemini 4 Carbon (High)
3. **Main Frontend Development (Phase 3–4):** Orchestrator (Planner: Gemini 4 Neon High / Executor: Gemini 4 Hydrogen Medium) — or Gemini 4 Hydrogen for straightforward styling/component tasks
4. **Complex Frontend / Performance Bugs:** Gemini 4 Neon (High)
5. **Code, Security, Accessibility & Performance Audit (Phase 5):** Gemini 4 Carbon (High)
6. **Final Build Verification & Deployment Prep (Phase 6):** Orchestrator
