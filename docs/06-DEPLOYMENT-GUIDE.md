# Phase 6: Deployment & Handover Guide

**Project:** IKAS Integrated Facility Solutions Ltd Corporate Website  
**Stack:** React 19 · Vite 6 · TypeScript · Tailwind CSS v4 · React Router · Framer Motion · React Hook Form + Zod

---

## 1. Pre-Launch Content & Asset Swap Checklist

Before deploying publicly, replace the clearly marked placeholders in these exact locations:

### A. Official Contact Details & WhatsApp
Edit `src/data/siteConfig.ts`:
- `contact.address` — Official Kampala street/building address
- `contact.phone` — Official telephone number(s)
- `contact.email` — Official IKAS email address
- `contact.hours` — Business operating hours
- `contact.socialLinks` — Add official Instagram, Facebook, LinkedIn, X URLs (automatically renders in Footer & Contact page)
- Set `VITE_WHATSAPP_NUMBER` in your hosting environment (digits only, e.g. `2567XXXXXXXX`) to automatically activate the discreet floating WhatsApp CTA and Contact page WhatsApp card.

### B. CEO Name & Portrait
Edit `src/components/sections/CeoMessageSection.tsx`:
- Replace `[Managing Director / CEO Name]` (2 places) with the official name.
- Pass the real portrait `src` into `<EditorialImage />`.

### C. Editorial Photography Slots (16 Distinct Slots)
Add compressed `.webp` or `.jpg` images into `src/assets/images/` and wire their imports into the corresponding `imageSlot.src` fields:
- **Home (`src/data/homeData.ts`):** Slots `01` (Hero), `02` (Intro), `03` (IKAS Home), `04` (IKAS Corporate), `05` (IKAS Events), `06` (IKAS Facility Support), `07`–`08` (Events Spotlight).
- **About (`src/data/aboutData.ts`):** Slot `09` (Company Intro) + CEO Portrait (`CeoMessageSection.tsx`).
- **Services (`src/data/servicesData.ts`):** Slots `10`–`13` (one per division).
- **Events (`src/data/eventsData.ts`):** Slots `14`–`15` (Event venue & coordination).
- **Approach (`src/data/approachData.ts`):** Slot `16` (Quality inspection team).

### D. Official Domain & SEO Files
Once the official domain is confirmed:
1. Set `VITE_SITE_URL=https://www.yourdomain.com` in hosting environment variables (automatically activates canonical links and `og:url`).
2. Update `public/robots.txt` with the live `Sitemap:` URL.
3. Replace `https://REPLACE_WITH_OFFICIAL_DOMAIN` in `public/sitemap.xml`.
4. Optionally add `"url"`, `"telephone"`, `"email"`, and `"address"` to the `Organization` JSON-LD script in `index.html`.

---

## 2. Contact Form Integration (No Exposed Secrets)

The contact form (`src/components/forms/EnquiryForm.tsx` + `src/utils/contactApi.ts`) is wired to `import.meta.env.VITE_CONTACT_FORM_ENDPOINT` and sends a clean JSON `POST` payload (`fullName`, `email`, `phone`, `service`, `message`, `source`, `submittedAt`).

Recommended integration options (zero API secrets in frontend):
1. **Formspree** — Create a form in Formspree, point notifications to the official IKAS inbox, and set `VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-id`.
2. **Custom Serverless Function (Vercel / Cloudflare / PHP on cPanel)** — Create a backend endpoint (e.g. `/api/contact`) that validates the payload server-side and forwards email via Resend, Postmark, or SMTP using server-only environment variables. Set `VITE_CONTACT_FORM_ENDPOINT=/api/contact`.

Never commit `.env` or private email/SMTP credentials into the repository.

---

## 3. Environment Variables (`.env.example`)

```env
VITE_SITE_URL=
VITE_CONTACT_FORM_ENDPOINT=
VITE_WHATSAPP_NUMBER=
```

---

## 4. Production Build Commands

```bash
npm install
npm run typecheck
npm run build
```

Output is generated in `dist/` (static HTML, CSS, code-split JS, logos, `favicon.png`, `robots.txt`, `sitemap.xml`).

---

## 5. Hosting & SPA Routing Options

- **Vercel (Recommended for static React SPAs):** `vercel.json` is already included with SPA fallback rewrites and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`). Connect the repo, add the 3 `VITE_*` env vars, and deploy.
- **Netlify:** Build command `npm run build`, publish directory `dist`, and add `/* /index.html 200` in `public/_redirects`.
- **cPanel / Apache (Shared Hosting):** Upload the contents of `dist/` to `public_html/` and add an `.htaccess` SPA fallback rule routing non-file requests to `/index.html`.

### Domain & DNS Checklist
- Point `A` / `CNAME` records from your registrar to your chosen host.
- Enable automatic HTTPS / SSL certificate and force `http://` → `https://` redirect.
- Configure `www` ↔ apex redirect consistently with `VITE_SITE_URL`.

---

## 6. Final Pre-Launch Testing Checklist

- [ ] Test all 6 routes (`/`, `/about`, `/services`, `/events`, `/approach`, `/contact`) plus a direct refresh on `/services` and `/events` (verifies SPA rewrites).
- [ ] Test 404 fallback (e.g. `/non-existent-page`).
- [ ] Verify Desktop (`1440px`), Tablet (`768px`), and Mobile (`375px`) layouts have zero horizontal overflow.
- [ ] Submit a live test enquiry via `/contact` and confirm email delivery to the official IKAS inbox.
- [ ] Verify WhatsApp floating button and Contact WhatsApp button open the official IKAS chat.
- [ ] Run Lighthouse (Mobile & Desktop) in Chrome DevTools to verify Performance, Accessibility, Best Practices, and SEO.
