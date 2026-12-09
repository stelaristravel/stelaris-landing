# Product

<!-- impeccable:product-schema 1 -->

> Source of truth: `brand/BRAND.md` and `landing/LANDING_SPEC.md`. Precedence: LANDING_SPEC > BRAND > tokens.css > any skill default. This file summarizes them for design tooling; if it ever disagrees with them, they win.

## Platform

web

## Stack

React · TypeScript · Tailwind CSS v4 (`@tailwindcss/vite`), scaffolded with Vite. lucide-react icons. No UI kit; motion via CSS transitions, or the `motion` package only where needed (LANDING_SPEC §2). Front end only: the waitlist submits through `src/lib/waitlist.ts`, mocked now, connected to a backend later.

## Users

U.S.-based travelers who take 2–6 trips a year and are tired of juggling apps, emails and screenshots: busy professionals, couples, families, and people who used to rely on a travel agent (BRAND §2, LANDING_SPEC §1). On the landing page they are evaluating whether Rovai is worth joining the waitlist for.

## Product Purpose

Rovai is a web app that keeps a whole trip in one place: AI-assisted planning, hotels and transport, a document wallet and a day-by-day timeline, with a real travel team behind it for members. Tagline: “Your journey, perfectly mapped.”

The landing page (v1) must: explain in seconds what Rovai is, who it is for and why it exists; build trust (who made it, the real team behind it, how documents are handled); and turn visitors into waitlist sign-ups, the single conversion goal. Primary CTA everywhere: “Join the waitlist.”

## Positioning

The calm, organized way to travel, planned by you or by us. Self-service planning tools plus an actual travel team (founded by a travel-industry professional) who plan, quote and book for members, with the traveler approving everything in the app.

## Operating Context

- Plans: Free · Member US$59.99/mo · Premium US$199.99/mo. Paid plans switch on only after the LLC and Florida Seller of Travel registration. Nothing can be purchased on the landing.
- Free plan books on partner sites with trip details prefilled; members have bookings handled by the team; Premium adds a dedicated agent on weekdays.
- Language: English (v1), U.S. travelers.

## Capabilities and Constraints

- Waitlist: email (required), first name, travel style, consent. Six states: idle, invalid, loading, success, already joined, error (LANDING_SPEC §4).
- All copy in `landing/src/content/copy.ts`; flags `SHOW_PLANNED_PRICES`, `CONTACT_EMAIL`, `SOCIAL_LINKS`.
- No dark mode in v1.
- **Undecided (pending María Paz, BRAND §13):** approval of the “Field Notes” direction, the olive logo recolor and the fonts; vector logo; founder photo and bio; owned/licensed photos; contact email, socials, legal name; whether planned prices show; her status vocabulary; featured destinations and demo trip; Premium agent hours.

## Brand Commitments

Binding (BRAND.md §3–§11): “Field Notes” concept: olive + paper + ink with a single clay accent; flat hairline bento tiles; Fraunces / Instrument Sans / JetBrains Mono; dashed route lines, passport stamps, postcard photos, faint paper grain used lightly. Not teal/blue/neon/gradients, glass cards, heavy shadows, emoji, 3D icons, stock sunsets. Voice: a well-traveled friend who keeps your papers in order: calm, warm, precise, brief; no clichés, no exclamation marks. Values come only from `brand/tokens.css`. Skills may refine craft but must not change palette, fonts, photos or layout style.

## Evidence on Hand

- Founder: María Paz, a travel-industry professional, now independent. Bio is a placeholder until she sends it.
- `brand/references/old-mockups-light.webp` and `old-mockups-dark.webp`: Paz’s app screens, structure/content reference only.
- `brand/references/rovai-logo-original-mint.png`: original raster logo (mint); vector pending.
- **None exist and must not be fabricated:** testimonials, user counts, ratings, partner logos, certifications, press.

## Product Principles

1. One place: plans, bookings and documents together.
2. Real people behind it: the team is a real “we”.
3. Private by design: documents encrypted, visible only to the traveler and (for members) their advisor.
4. Calm over hype: be specific and brief; never invent proof.
5. One goal per page: every path leads to “Join the waitlist.”

## Accessibility & Inclusion

WCAG 2.1 AA contrast, visible focus, touch targets ≥ 44px, labeled inputs, alt text, full keyboard flow, `prefers-reduced-motion` respected, never color alone for status (BRAND §12).
