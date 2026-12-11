# All Allurel Apparel Private Limited – Next.js website

Next.js 14 (App Router) + React 18 + Framer Motion. Static content, no database.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```
Needs Node.js 18.17 or newer.

## Folder structure
```
allurel-nextjs/
├─ public/images/            img1.jpg … img23 (logo, banners, products, patterns)
├─ src/
│  ├─ app/
│  │  ├─ layout.jsx          fonts, metadata, navbar, footer, preloader
│  │  ├─ page.jsx            home page: stacks all sections in order
│  │  └─ icon.png            favicon
│  ├─ components/
│  │  ├─ layout/             Navbar, Footer, Preloader, ScrollProgress, WhatsAppButton
│  │  ├─ sections/           Hero, OfferStrip, Marquee, BannerSlider, Collections,
│  │  │                      Lookbook, ParallaxBanner, WhyUs, Process, About,
│  │  │                      Visit (animated GPS map), Enquiry (WhatsApp form)
│  │  └─ ui/                 Reveal, SectionHeading, Button, Counter, Sparkles
│  ├─ data/
│  │  ├─ site.js             ★ phone, email, address, WhatsApp number, links
│  │  ├─ collections.js      collection cards, lookbook, stats, process, text
│  │  └─ banners.js          hero slides and banner slider content
│  └─ styles/globals.css     colours (maroon, gold, ivory), layout, animations
├─ next.config.mjs  jsconfig.json  package.json
```

## What to edit
- **Business details:** `src/data/site.js` (WhatsApp number format: `919876543210`).
- **Products, text, numbers:** `src/data/collections.js`.
- **Banners:** `src/data/banners.js`.
- **Photos:** replace any file in `public/images/` keeping the same name (img1–img23).
- **Colours:** variables at the top of `src/styles/globals.css`.

## Deploy
Push to GitHub and import the repo on vercel.com (zero configuration).
# allurelwebsite
