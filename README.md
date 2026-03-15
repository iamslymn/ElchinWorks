# ElchinWorks — Home Repairs & Renovations Website

Modern, minimal, conversion-focused marketing website for **ElchinWorks**, a Canadian home renovation and handyman brand serving the Greater Toronto Area.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui (base-ui)
- **Icons:** lucide-react
- **Fonts:** DM Serif Display (headings), Geist (body)

## Pages

| Page | Route |
|------|-------|
| Home | `/` |
| Services | `/services` |
| About | `/about` |
| Service Areas | `/service-areas` |
| Contact | `/contact` |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home
│   ├── services/page.tsx
│   ├── about/page.tsx
│   ├── service-areas/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/             # Header, Footer
│   ├── sections/           # Page sections (Hero, FAQ, CTA, etc.)
│   └── shared/             # Reusable components
│       ├── SectionHeading
│       ├── ServiceCard
│       ├── TestimonialCard
│       ├── StatCard
│       └── AreaCard
└── lib/
    └── utils.ts
```

## Brand Colors

| Token | Value | Usage |
|-------|-------|-------|
| Brand Dark | `#1a1a1a` | Text, backgrounds |
| Brand Copper | `#b87333` | Accent, CTAs |
| Brand Off-White | `#f8f6f2` | Section backgrounds |
| Brand Warm Gray | `#e8e4dd` | Borders, dividers |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deployment

This project is ready for Vercel deployment:

1. Push to GitHub
2. Import into Vercel
3. Deploy — zero configuration needed

```bash
# Or deploy via Vercel CLI
npx vercel
```

## Customization

- **Contact info:** Update phone/email in `src/components/layout/Footer.tsx` and `src/app/contact/page.tsx`
- **Service areas:** Update in `src/components/sections/ServiceAreasSection.tsx` and `src/app/service-areas/page.tsx`
- **Images:** Replace placeholder `<div>` blocks with real `<Image>` components
- **Colors:** Brand tokens are in `src/app/globals.css` under `:root`
- **Form:** Wire up `src/components/sections/ContactForm.tsx` to your backend (Resend, Formspree, etc.)
- **Domain:** Update `metadataBase` in `src/app/layout.tsx` when live

## Image Placeholders

All image areas currently show styled gradient placeholders. Replace with real project photos using Next.js `<Image>` component for optimal performance.
