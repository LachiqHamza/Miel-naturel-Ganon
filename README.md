# Miel Naturel Ganoun — MielNaturel.ma

Premium landing page for **Miel Naturel Ganoun**, a Moroccan artisanal honey
brand with two physical stores and a wholesale business.

Built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4**.
All photography was generated with **Higgsfield** (marketing_studio_image for
the hero shot, z_image for the rest) with a consistent warm-golden, Moroccan
artisanal art direction, then optimized to WebP.

## Stack

- Next.js 15, React 19, TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css` via `@theme`)
- `next/font` — Amiri (display) + Cairo (body), Arabic-first RTL layout
- `next/image` for responsive, lazy, AVIF/WebP-optimized images
- **Hero**: cinematic Higgsfield macro-bee backdrop with mouse-parallax
  depth, animated SVG bees on sinusoidal flight paths with fluttering wings
  (`fx/FlyingBees.tsx`), golden dust particle canvas, film grain, staged
  headline entrance.
- **Motion**: Lenis smooth scrolling (desktop), GSAP ScrollTrigger scrubbed
  storytelling (async-loaded), Framer Motion micro-interactions (navbar),
  plus the hand-rolled FX in `src/components/fx/`: custom cursor, scroll
  progress bar, mouse + scroll parallax, 3D tilt cards with glare, magnetic
  CTAs, count-up stats, CSS marquee, film grain, ghost words, animated conic
  card borders, glassmorphism. All of it honors `prefers-reduced-motion`.
- Product labels: the Arabic product names are typeset in Amiri (the site's
  display font) onto Higgsfield-generated blank-label jar photos via
  Pillow + arabic-reshaper at native 2K resolution — pixel-perfect Arabic,
  no AI text garbling.

## Structure

```
src/
  app/
    layout.tsx      # RTL html, fonts, SEO metadata, Open Graph, robots
    page.tsx        # section composition + JSON-LD (Organization, 2 Stores,
                    # WebSite, product ItemList)
    globals.css     # brand palette, keyframes, reveal + map styles
    sitemap.ts      # /sitemap.xml
    robots.ts       # /robots.txt
  components/       # Navbar, Hero, TrustBar, Products, Story, Services,
                    # Testimonials, Stores, ContactCTA, Footer,
                    # WhatsAppButton, Reveal, SectionHeading, icons
  lib/
    site.ts         # brand, WhatsApp, store locations (coords + embed URLs)
    products.ts     # the 6 honey varieties
public/images/      # Higgsfield-generated WebP assets + og.jpg
```

## Business data

- WhatsApp: [+212 652-273665](https://wa.me/212652273665) — floating button on
  every page, plus per-product prefilled order messages.
- Stores: two locations rendered with responsive Google Maps embeds and
  "Open in Google Maps" buttons (`src/lib/site.ts`).

## Develop

```bash
npm install
npm run dev
```

## Deploy (Vercel)

Push to a Git repo and import in Vercel — zero config needed. Update
`site.url` in `src/lib/site.ts` if the production domain differs from
`https://mielnaturel.ma`.
