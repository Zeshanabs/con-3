# Kharal's Ventures — "Blueprint Contractor" website

React 18 + Vite + Tailwind CSS 3, GSAP (ScrollTrigger + Flip), CountUp.js, Swiper, Lenis.
The design brief is in `PROMPT.md`.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/ (also regenerates public/sitemap.xml)
npm run preview   # serve the built site locally
```

Deploy the `dist/` folder to any static host. `public/_redirects` (Netlify/Cloudflare Pages style)
sends every route to `index.html` so deep links such as `/projects/<slug>` work.

## Where the content lives

| What | File |
| --- | --- |
| Company details, phone, WhatsApp number, CUIN/NTN, **PEC placeholder**, hero stats | `src/data/company.json` |
| Services (one page each at `/services/<slug>`) | `src/data/services.json` |
| Projects (title, client, location, value PKR, year, status, category, progress %, images) | `src/data/projects.json` |
| Tender notices (dates + PDF links) and prequalification pack | `src/data/tenders.json` |
| Equipment counts | `src/data/equipment.json` |
| Registrations / certificates (SECP, FBR, PEC, ISO "planned") | `src/data/registrations.json` |
| Leadership, history timeline, delivery process | `src/data/leadership.json`, `src/data/timeline.json` |
| Real estate listings | `src/data/properties.json` |
| Testimonials, client marquee, job openings | `src/data/testimonials.json`, `src/data/clients.json`, `src/data/careers.json` |
| Navigation labels | `src/components/nav.js` |
| Homepage section text | `src/sections/Hero.jsx`, `src/sections/HomeSections.jsx` |
| Page titles / meta descriptions | the `useSeo({...})` call at the top of each file in `src/pages/` |
| Site-wide SEO, Open Graph, JSON-LD (GeneralContractor + LocalBusiness) | `index.html` |

Everything marked `"sample": true`, "Sample data", "placeholder" or `*` is illustrative and must be
replaced with verified information before launch. The PEC category is deliberately shown as
`[PEC CATEGORY — TO BE CONFIRMED]`.

## Brand colours and fonts

Colours are defined once in `tailwind.config.js` (`navy`, `bronze`, `ivory`, `status`). A few CSS-only
effects in `src/index.css` repeat the same hex values (blueprint grid, outlined headline word, pills).
Montserrat is loaded from Google Fonts in `index.html`.

## Swapping the logo

Placeholder logos are in `public/logo/` (copied from `_brand/logo/`). Replace them with the official
artwork **using the same filenames**:
`logo-light.svg` (used on navy — header & footer), `logo-navy.svg`, `kv-monogram.svg` (favicon), `kv-monogram-navy.svg`.
The logo is rendered with a fixed height and automatic width, so it is never stretched.

## Swapping images

All photos are Unsplash URLs stored in the JSON files (and a few page banners passed as `image=` in
`src/pages/*.jsx`; the hero photo is `HERO_IMAGE` in `src/sections/Hero.jsx`). To use your own photos,
put them in `public/images/` and change the URL to `/images/your-photo.jpg`.

## Swapping PDFs

Placeholder PDFs are in `public/docs/` (company profile, prequalification pack, certificates, tender
notices, QHSE policy). Replace any file with the real document **keeping the filename**, or add a new
file and update its path in the JSON. `npm run pdfs` regenerates the placeholders (it overwrites
files with the same names — don't run it after adding real documents).

## Forms

There is no backend. Every form (contact/quote, tender enquiry, service enquiry, real estate, careers)
opens WhatsApp (`wa.me/923342222661`) with the message pre-filled and shows a success state.
The contact form's file input only lists the chosen files and asks the visitor to email them.
Change the number in `src/data/company.json` (`whatsapp`).

## Accessibility & motion

Keyboard-accessible mega-menu (Enter/Space/ArrowDown to open, Esc to close), skip link, focus
outlines, alt text, stacked cards instead of tables on mobile. With `prefers-reduced-motion`, Lenis,
GSAP animations, counters and the marquee are disabled. Tender pages have a print stylesheet.
