# Aurelia Residences — Luxury Real Estate Landing Page

A single-page, cinematic real estate site built with React + TypeScript + Tailwind CSS,
animated with Framer Motion + GSAP (ScrollTrigger) and scrolled with Lenis.

## Design system

- **Background** `#0B0B0B` · **Surface** `#141414` · **Primary** white · **Accent (gold)** `#C8A46B` · **Text** `#ECECEC`
- **Display type**: Fraunces (editorial serif, used large and thin-weight)
- **Body/utility type**: Inter (uppercase, letter-spaced labels for eyebrows/nav)
- **Signature element**: a trailing gold ring cursor (desktop only) that echoes the gold
  hairlines and dividers used throughout the page — see `src/components/CursorRing.tsx`

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Structure

```
src/
  components/
    Navbar.tsx           glass nav, blurs + logo scales on scroll
    Hero.tsx              fullscreen parallax hero, line-by-line text reveal
    FeaturedProperties.tsx cards rotate/slide in on scroll, hover zoom + glow
    Lifestyle.tsx          GSAP-pinned crossfading parallax section
    VillasShowcase.tsx     scroll-driven horizontal gallery, active card expands
    Amenities.tsx          3-column grid, icons animate into view
    FloorPlans.tsx         interactive floor plan switcher
    Statistics.tsx         count-up numbers, background brightens on view
    Testimonials.tsx       infinite marquee, pauses on hover
    Contact.tsx            enquiry form + magnetic CTA + map
    MagneticButton.tsx      reusable magnetic/glow button
    CursorRing.tsx          signature trailing cursor
    Footer.tsx
  data/content.ts          all copy + property/villa/amenity/testimonial data
  hooks/useLenis.ts         Lenis + GSAP ScrollTrigger sync, respects reduced motion
```

## Notes

- All motion respects `prefers-reduced-motion` (Lenis and cursor disable themselves; CSS
  fallback collapses animation durations globally in `index.css`).
- Images are placeholder Unsplash photography — swap the URLs in `src/data/content.ts`
  and `Hero.tsx`/`Lifestyle.tsx` for real property photography before launch.
- The Google Maps embed in `Contact.tsx` uses a generic query string — replace with the
  real address once available.
- Replace the marketing name **Aurelia** and copy in `src/data/content.ts` with the real
  development's name/details.
