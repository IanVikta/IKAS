# Phase 1: Discovery & Content Audit

**Sources Audited:**
- `Master prompt.md`
- `IKAS PROFILE.pdf` (16 pages, Adobe InDesign 17.3, dated November 2026)

---

## 1. Workspace Audit

Current contents of `c:\laragon\www\IKAS`:
- `IKAS PROFILE.pdf` (29.8 MB, 16-page corporate profile)
- `Master prompt.md` (23.5 KB, project specification)
- No existing frontend code, `package.json`, or standalone image/logo files.

Environment verified:
- Node.js `v24.21.0`
- npm `11.19.0`

---

## 2. Verified Official Company Content (from `IKAS PROFILE.pdf`)

All website copy must strictly adhere to this verified source material.

### Brand Identity
- **Legal Name:** IKAS Integrated Facility Solutions Ltd
- **Tagline:** `Clean Spaces. Exceptional Service.`
- **Service Summary Line:** `Facility Services | Cleaning & Hygiene | Event Planning | Event Coordination | Event Management | Facility Support`
- **Market Positioning:** Uganda (Kampala and across Uganda) — residential, corporate, commercial, institutional, and private clients.

### Company Introduction (Page 3)
> IKAS Integrated Facility Solutions Ltd is a professional facility-services and events-management company providing reliable, high-quality solutions to residential, corporate, commercial, institutional and private clients. We provide professional cleaning, hygiene, facility support, event planning, event coordination and event management services, with a commitment to professionalism, reliability, quality and customer satisfaction.
>
> IKAS combines well-trained personnel, appropriate equipment, quality products, effective planning and structured service systems to deliver clean, organised, safe and memorable environments. Our services range from one-time assignments and private events to recurring cleaning contracts, corporate facility support and full event-management services. As the company grows, IKAS will progressively expand into broader facility-management, property-support and outsourced business-support services.

### Vision & Mission (Page 3)
- **Vision:** *To become a trusted and leading integrated facility and events-solutions company in Uganda, recognised for professionalism, reliability, innovation and exceptional service delivery.*
- **Mission:** *To provide professional, affordable and dependable facility and event solutions that improve the cleanliness, hygiene, safety, appearance and functionality of our clients' environments while creating meaningful employment opportunities.*

### Core Values (Page 3)
1. **Professionalism** — We maintain high standards of conduct, appearance and service delivery.
2. **Reliability** — We honour our commitments and ensure that clients can depend on our services.
3. **Integrity** — We operate honestly, transparently and responsibly.
4. **Quality** — We continuously maintain and improve our service standards.
5. **Respect** — We treat our clients, employees, suppliers and partners with dignity.
6. **Safety & Hygiene** — We prioritise safe working practices and healthy environments.
7. **Customer Satisfaction** — We listen to our clients and continuously improve our services based on their needs.
8. **Innovation** — We embrace modern methods, technology and better practices to improve service delivery.

### Service Divisions (Pages 4–8)
1. **IKAS Home — Residential Cleaning & Facility Support**
   - 13 services: Regular house cleaning, Deep house cleaning, Move-in and move-out cleaning, Kitchen cleaning, Bathroom and toilet cleaning, Floor cleaning, Window cleaning, Sofa and upholstery cleaning, Mattress cleaning, Carpet cleaning, Dusting, General housekeeping support, Hygiene and sanitation support.
   - Engagement models: One-time, weekly, biweekly, or monthly.
2. **IKAS Corporate — Commercial & Facility Services**
   - 12 target client sectors: Corporate offices, Shops and retail outlets, Schools, Clinics and healthcare facilities, Restaurants, Hotels and guest houses, Apartment buildings, Gyms, Religious institutions, Government and non-government organisations, Property management companies, Commercial and institutional premises.
   - Engagement models: Daily, weekly, monthly, or long-term service contracts.
3. **IKAS Events — Event Planning, Coordination, Management & Venue Support**
   - **01 Event Planning:** Concept development, planning & scheduling, budget preparation & management, venue sourcing & coordination, programme development, supplier & vendor sourcing, logistics planning, guest-management planning, entertainment planning, décor & setup coordination.
   - **02 Event Coordination:** Venue, catering, décor, entertainment & artiste, photography & videography, sound & lighting, guest & ushering, transportation, supplier & vendor, protocol & VIP coordination, event-day scheduling.
   - **03 Event Management:** Event-day management, guest reception & management, ushering services, protocol management, VIP management, programme coordination, vendor supervision, venue supervision, time management, problem-solving & contingency coordination, post-event supervision.
   - **04 Events Supported (17 types):** Weddings, Introduction ceremonies, Kukyala ceremonies, Kwanjula ceremonies, Birthday celebrations, Baby showers, Graduations, Corporate functions, Conferences, Workshops, Seminars, Product launches, Award ceremonies, Concerts, Private parties, Community events, Institutional events.
   - **Unique Advantage (Venue Cleaning & Support):** Both event-management support and professional cleaning from one company — structured across **Before the Event** (7 items), **During the Event** (6 items), and **After the Event** (7 items).
4. **IKAS Facility Support — Integrated Facility Solutions**
   - **IMPORTANT GUARDRAIL:** The profile explicitly frames this section as progressive growth / *"Potential services include:"* and notes *"Where specialised services are required, IKAS may work with qualified personnel and approved service partners."*
   - 12 listed areas: General facility support, Property support services, Grounds and compound maintenance coordination, Waste-management support, Hygiene and sanitation services, Pest-control coordination, Basic maintenance coordination, Facility inspection and reporting, Janitorial services, Hygiene and cleaning-supply management, Facility staff management, Outsourced facility-support services.

### Service Approach & Quality Assurance (Page 10)
- **6-Stage Process:** `01 ASSESS` → `02 PLAN` → `03 EXECUTE` → `04 INSPECT` → `05 HANDOVER` → `06 FOLLOW-UP`
- **10 Quality Assurance Practices:** Staff training, Standard Operating Procedures, Cleaning and service checklists, Supervisor inspections, Appropriate use of cleaning products, Proper equipment handling, Health and safety procedures, Customer feedback, Regular service reviews, Performance monitoring.

### Personnel Standards & Management Structure (Pages 11–12)
- **Staff Expectations (9 standards):** Approved company uniforms, company identification, follow established procedures, handle equipment responsibly, respect client privacy, maintain confidentiality, report incidents promptly, follow health and safety requirements, maintain professional conduct at all times.
- **Management Structure (6 roles):** Managing Director; Operations & Facility Manager; Events Manager; Facility Supervisors / Event Coordinators; Team Leaders; Cleaning, Facility & Event Staff.

### Our Commitment (Page 15)
- Preserved verbatim/faithfully for the About Us and Commitment sections.

---

## 3. Strict Content Rules (Zero Fabrication)

Per Master Prompt §13, we will **NOT** invent:
- Client names, logos, or testimonials
- Awards or certifications
- Company statistics (e.g. "500+ clients", "10+ years")
- Project case studies / portfolios
- Staff headcount
- Fake phone numbers, emails, or street addresses

---

## 4. Missing Assets & Information Register (Action Required from Client)

| # | Item | Status | Impact / Placeholder Strategy |
| :--- | :--- | :--- | :--- |
| 1 | **Official IKAS Logo Files** (SVG + high-res transparent PNG, light & dark variants) | **Missing** (only embedded inside 30MB PDF) | Cannot recreate/distort logo per brand rules. Please provide original vector/PNG files (or confirm if we should extract the logo image from `IKAS PROFILE.pdf`). |
| 2 | **Brand Magenta Confirmation** | **Needs Confirmation** | PDF uses **`#EE306F`** (67 occurrences); Master Prompt cited **`#D14870`** as an initial visual sample. Confirm whether to use `#EE306F` as primary accent (with `#D14870` / `#C41E56` for hover & WCAG text contrast). |
| 3 | **Official Contact Details** (Physical address, phone number, email address, business hours) | **Missing** (not in PDF) | Display clearly marked placeholders (`[Official Kampala Address Pending]`, etc.) until supplied. |
| 4 | **Official WhatsApp Number** | **Missing** | Floating WhatsApp button and WhatsApp CTA will be built as config-driven components and remain hidden/inactive until the official number is provided. |
| 5 | **Social Media URLs** (Instagram, Facebook, LinkedIn, X, etc.) | **Missing** | Omit empty dead links or keep config-driven placeholders ready to activate. |
| 6 | **Domain Name** (e.g., `ikas.co.ug` or `ikasfacilities.com`) | **Missing** | Required for canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt`. |
| 7 | **Contact Form Integration** (Formspree, Web3Forms, Resend, or custom backend API) | **Missing** | Frontend will be built with a clean adapter (`VITE_CONTACT_FORM_ENDPOINT`) + mock/dev fallback so it is production-ready without exposing any credentials. |
| 8 | **Photography Assets** | **Needs Decision** | Do you have real IKAS team/event photography, or should we generate/curate consistent, authentic Ugandan/East African editorial photography for each service section? |
| 9 | **Facility Support Operational Scope** | **Needs Confirmation** | Confirm which of the 12 Facility Support services are currently operational vs. partner-coordinated/upcoming so wording stays 100% accurate. |
