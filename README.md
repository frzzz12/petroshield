# PT Petroshield Global Nusantara — Corporate Website

Official corporate website for **PT Petroshield Global Nusantara** (*Reliable Partner in the Coal Mining Industry*), built with **Vite + React + Tailwind CSS**, self-hosted **Geist** typography (`@fontsource-variable/geist`), bilingual (`ID` / `EN`) country flag switcher, and SEO prerendering.

## Pages

- `/` — **Home**: Hero carousel using `public/assets/img/`, Company Overview & key facts, Vision & Mission band, Core Operations horizontal carousel, Corporate Commitments & Business Values, Industry Capabilities marquee, and CTA banner.
- `/about` — **About Us**: Corporate overview, Vision & 4-pillar Mission accordion, History & Milestones timeline, Corporate Commitments & Business Values, and Good Corporate Governance (GCG).
- `/company-profile` — **Company Profile (Profil Perusahaan)**: Corporate fact sheet, downloadable official PDF profile (`public/docs/PT-Petroshield-Global-Nusantara-Company-Profile.pdf`), Mining Operations showcase with image switcher, and interactive Multi-GAR Coal Specifications explorer.
- `/contact` — **Contact**: Commercial marketing email (`marketing.prod@petroshield.id`) with one-click copy, address/site summary, embedded map, and inquiry form.

## Scripts

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Build production bundle + prerender SEO HTML per route
npm run preview  # Preview production dist/
```
