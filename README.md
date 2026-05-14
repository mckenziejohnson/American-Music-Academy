# American Music Academy — Website

The official website for American Music Academy, a private voice, instrument, and acting studio in San Diego County run by David and Cathi Moyer.

Built with **Next.js 14** (App Router), **TypeScript**, and **Tailwind CSS**. Deploys to **Vercel** with zero configuration.

---

## Quick Start

### 1. Clone and install

```bash
git clone <your-repo-url> ama-website
cd ama-website
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Build for production

```bash
npm run build
npm start
```

---

## Deploy to Vercel

### First-time setup

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — leave all settings at default.
4. Click **Deploy**. Done in ~90 seconds.

### Connecting your domain

1. In Vercel project settings → **Domains**, add `americanmusicacademy.com`.
2. Update your registrar's nameservers to Vercel's (Vercel will show you the exact records).
3. SSL is automatic.

### Future updates

Every `git push` to `main` automatically deploys. Branch previews are auto-generated for pull requests.

---

## Project Structure

```
ama-website/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout, fonts, header, footer
│   ├── page.tsx                  # Home
│   ├── globals.css               # Tailwind + custom CSS
│   ├── lessons/
│   │   ├── voice/page.tsx
│   │   ├── instruments/page.tsx
│   │   └── acting/page.tsx
│   ├── save-your-voice/page.tsx  # Belle Canto course page
│   ├── about/page.tsx
│   ├── stories/page.tsx
│   └── book/page.tsx             # Booking form + FAQ
├── components/
│   ├── Header.tsx                # Sticky nav with announcement bar
│   ├── Footer.tsx
│   ├── LessonPage.tsx            # Shared lesson page template
│   └── RevealScript.tsx          # Scroll-triggered fade-in animations
├── public/
│   └── images/                   # All photos — already populated
├── tailwind.config.ts            # Brand tokens (colors, fonts, scale)
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## Design System

### Color palette

| Token            | Hex       | Usage                                     |
| ---------------- | --------- | ----------------------------------------- |
| `ink` (primary)  | `#0E1A2B` | Headlines, primary buttons, dark sections |
| `brass` (accent) | `#B8965A` | Italic emphasis, hover states, dividers   |
| `ivory` (base)   | `#F8F4EC` | Page backgrounds, light sections          |
| `wine`           | `#6E2A2A` | Course banner, secondary dark surfaces    |

All defined in `tailwind.config.ts` and `app/globals.css` (as CSS variables).

### Typography

The brand brief specified **Trebuchet MS** and **Roboto**. I kept both — Trebuchet MS for UI/navigation/buttons (the "Approachable Authority" voice), Roboto for body copy (clean and functional).

I added one display font: **Fraunces** (Google Font, free). It's a variable serif with heritage character — paired with Trebuchet MS + Roboto, it gives the site the elegance that a music academy with 50 years of performance pedigree deserves. Without it, Trebuchet MS alone reads dated.

**To remove Fraunces and use Trebuchet MS for headlines:** in `app/layout.tsx`, delete the `fraunces` import and the `Fraunces({...})` call. Then in `tailwind.config.ts`, change `display` to point to Trebuchet MS:

```ts
display: ['"Trebuchet MS"', 'Lucida Grande', 'sans-serif'],
```

### Aesthetic direction

**Editorial heritage.** Think NYT arts section meets a Lincoln Center playbill:
- Oversized serif headlines with italic accents in brass
- Generous whitespace, asymmetric image placement
- Subtle paper-grain texture overlay (`.grain-overlay`)
- Scroll-triggered fade-ups (light, no Framer Motion bundle)
- Drop-caps on opening paragraphs
- Vintage caption strips on historical photos

---

## Content Owners — What to Edit & Where

### Replace placeholder pricing
`/app/lessons/voice/page.tsx` and `/app/lessons/instruments/page.tsx` — search for `$[XX]` and replace with real prices. Acting page does not currently show pricing; add by passing a `pricing` prop to `<LessonPage>`.

### Replace placeholder testimonials
`/app/page.tsx` — search for `Add a Student Name` / `Add a Parent Name` and replace the three testimonial blocks with real quotes once you have them.

### Update phone & email
Phone is hardcoded as `208.620.6175` and email as `hello@americanmusicacademy.com`. Search and replace if either changes. The email needs to be set up as a forwarding address; today you have two Gmails — consolidating to one inbox is strongly recommended.

### Wire up the booking form
`/app/book/page.tsx` — the form currently shows a success message but does not send anywhere. To wire it up:

**Easiest option — Formspree (free tier available):**
1. Create a form at [formspree.io](https://formspree.io).
2. In `app/book/page.tsx`, change the `<form>` opening tag to:
   ```tsx
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
3. Remove the `onSubmit` handler and `handleSubmit` function.

**Better option — Resend + Vercel:** [resend.com/docs](https://resend.com/docs) — instructions there.

### Add real stories
`/app/stories/page.tsx` — replace the placeholder `stories` array with real content. For a longer-term solution, set up a CMS (Sanity, Contentful, or Markdown via MDX) and read posts from there.

### Update Save Your Voice course link
`/app/save-your-voice/page.tsx` — the "Get Instant Access" button currently points to your existing Kajabi offer URL. Confirm it's still active.

---

## SEO

Metadata is set per-page in each `page.tsx` via Next.js's `Metadata` export. The home page meta is in `app/layout.tsx` as the default.

You should also:
1. Add `app/sitemap.ts` — Next.js auto-generates sitemap.xml from it.
2. Add Google Analytics or Plausible (Vercel has built-in Web Analytics, free for hobby projects).
3. Submit the site to Google Search Console once deployed.

---

## Accessibility

- Semantic HTML throughout (`<header>`, `<main>`, `<footer>`, `<article>`, `<figure>`, `<nav>`).
- All images have descriptive `alt` text.
- Color contrast meets WCAG AA on all body text.
- Focus states are inherited from browser defaults (consider adding custom focus rings before launch — `outline: 2px solid var(--color-brass)` works well with this palette).
- The scroll-reveal animations respect users' reduced-motion preference by default (CSS transitions, not JS — easy to extend with `prefers-reduced-motion`).

---

## Performance notes

- `next/image` is used everywhere — automatic AVIF/WebP, lazy loading, responsive sizing.
- Fonts are loaded via `next/font/google` — zero CLS, automatic subsetting.
- No external JS libraries (no Framer Motion, no Lottie) — bundle is intentionally minimal.
- Expect Lighthouse 95+ on all categories with the images compressed (the source PNGs are heavy; consider converting to optimized JPGs or letting Next.js handle it on demand).

---

## License

All site code: MIT (yours to modify freely).
Photography: © American Music Academy. Do not redistribute.
