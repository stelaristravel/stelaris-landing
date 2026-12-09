# Rovai — landing page (v1, front end)

The waitlist landing page for Rovai, built from `landing/LANDING_SPEC.md` (what the page says and does) and `brand/BRAND.md` (how it looks). When they disagree, LANDING_SPEC wins, then BRAND, then `brand/tokens.css`.

Stack: Vite · React · TypeScript · Tailwind CSS v4 · lucide-react · react-router. Fonts are self-hosted with Fontsource (Fraunces, Instrument Sans, JetBrains Mono).

## Run it

Requires Node 20 or newer.

```bash
cd landing
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, production build and prerender into landing/dist
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

Routes: `/` (the landing), `/terms`, `/privacy`, `/cookies` (legal placeholders, marked "Draft — pending legal review" and `noindex`).

**Prerendering:** `npm run build` also renders every route to static HTML (`scripts/prerender.mjs`, using `src/entry-server.tsx`), so `dist/` holds `index.html`, `terms/index.html`, `privacy/index.html` and `cookies/index.html`. The page shows its content before the JavaScript loads (mobile Lighthouse went from 82 to 99 on performance), and React then takes over the existing HTML. When you add a route, add it to `src/AppRoutes.tsx`; the legal pages are picked up from `legal.pages` in `copy.ts`.

**Hosting:** any static host. Each route has its own folder with an `index.html`, so no rewrite rule is required; an SPA fallback (`/* /index.html 200` on Netlify, a rewrite on Vercel, the default on Cloudflare Pages) is still harmless and the app handles it. `public/robots.txt` keeps the draft legal pages out of search; update it, and add an absolute `og:url`/`canonical`, once the domain is known.

## Where things live

```
brand/                 BRAND.md, tokens.css (all colours, type, radii, motion), logo files
landing/
  index.html           <title>, meta description, Open Graph / Twitter tags, icons
  og/                  sources for the OG image and app icons (not part of the build)
  scripts/prerender.mjs  writes the static HTML for every route after `vite build`
  public/              favicon.svg, favicon-32.png, apple-touch-icon.png, og-image.png, robots.txt
  src/
    content/copy.ts    ALL page copy and the feature flags (see below)
    content/photos.ts  photo URLs, sizes and credits
    sections/          one file per page section, in LANDING_SPEC §3 order
    components/        Button, Input, Chip, Stamp, BentoTile, SectionHeader, RouteLine,
                       PhoneFrame, Accordion, Sheet, WaitlistInline, RovaiMark/RovaiLockup
    components/fragments/  the small static app UI pieces shown inside tiles (itinerary, map,
                       wallet, alerts, swipe, timeline, quote)
    pages/Legal.tsx    the three legal placeholder pages
    AppRoutes.tsx      the routes, shared by main.tsx (browser) and entry-server.tsx (prerender)
    lib/               waitlist.ts (adapter), analytics.ts (GA4 stub), links.ts, waitlistForm.ts,
                       useReveal.ts (scroll reveal), useReducedMotion.ts, cn.ts
  review/              screenshots from each build phase (phase3…phase6)
```

Styling uses Tailwind classes generated from `brand/tokens.css` only (`bg-paper`, `text-olive-600`, `rounded-xl`, `ease-soft`, …). There are no hex values in `src/`. To change a colour, change the token.

## Copy

Every visible string is in `src/content/copy.ts`, grouped by section in page order. Edit the text there; components only read it. Strings marked `PLACEHOLDER` are waiting on Paz (see BRAND §13): About text, FAQ answers, legal name, contact email, social links, the demo trip data.

## Flags (top of `src/content/copy.ts`)

| Flag | What it does |
|---|---|
| `SHOW_PLANNED_PRICES` | `true`: Plans shows US$0 / US$59.99 / US$199.99 per month with a "Planned pricing" stamp. `false`: Plans shows features only with a "Coming soon" stamp. |
| `CONTACT_EMAIL` | The address used in the FAQ, footer and legal pages. Currently `hello@rovai.example`, a placeholder that receives no mail. |
| `SOCIAL_LINKS` | Instagram / Facebook / LinkedIn. A link with an empty `href` is not rendered. |
| `SHOW_BUILT_WITH` | Shows or hides the "Designed and built with …" credit in About. |

## The waitlist

Flow (LANDING_SPEC §4): email + the required consent box → an optional "Tell us a bit more" step (first name, travel style) with **Save** or **Skip** (closing it counts as Skip) → one call to the adapter → success, already joined, or error with Retry.

The hero and the final band each have a form. The nav button scrolls to the hero form and the plan buttons to the final form (the nearest one below them); each records its own source (`nav`, `plans`). In the optional step the visitor sees the email they are joining with and can go back to fix it (Change email) without sending anything.

### Connecting a real backend

Components only ever call `submitWaitlist` in `src/lib/waitlist.ts`:

```ts
export async function submitWaitlist(entry: WaitlistEntry): Promise<WaitlistResult>
```

Today it is a mock: it waits 600–900 ms, stores entries in `localStorage` (`rovai.waitlist`) and answers `duplicate` for an email it already has. To go live, keep the signature and replace the body, for example with Supabase:

1. Create a `waitlist` table with a unique, lower-cased `email`, plus `first_name`, `travel_style`, `consent`, `source`, `created_at`.
2. In `submitWaitlist`, insert the entry (lower-case the email first).
3. Map the answer: unique-violation → `{ ok: false, reason: 'duplicate' }`; validation error → `'invalid'`; anything else (network, 5xx) → `'network'`; success → `{ ok: true }`.
4. Send the notification email to Paz from the backend (a database trigger or an edge function), not from the browser.
5. Keep keys server-side or use the backend's public/anon key with row-level security that only allows inserts.

Nothing else in the app needs to change. Remove the dev-only `+error` test hook when the mock goes.

**Testing the mock:** in dev, an email whose name part ends in `+error` (for example `test+error@example.com`) returns the Error state. To start over, delete the `rovai.waitlist` key in DevTools → Application → Local storage.

### Analytics

`src/lib/analytics.ts` exposes `track(event, props)` and logs to the console in dev. Events: `waitlist_view_form`, `waitlist_submit`, `waitlist_success`, `waitlist_error {reason}`, `cta_click {location}`, `faq_open {question}`. To wire GA4, load gtag in `index.html` and uncomment the `gtag` call in `track`.

## Images, icons and the OG image

- **Photos** come from Unsplash (credited in `src/content/photos.ts`) and are prototype stand-ins, loaded from Unsplash's CDN. Before launch, replace them with Rovai's own photos saved as WebP/AVIF in `public/` with explicit sizes (LANDING_SPEC §5).
- **Logo:** `RovaiMark` is an interim vector trace of the raster logo, recoloured to olive. Replace it with Paz's original vector when available (BRAND §6).
- **OG image / icons:** edit `og/og-image.html` or `og/icon.html`, then with `npm run dev` running:
  ```bash
  ../.claude/skills/impeccable/scripts/impeccable.cmd shot http://localhost:5173/og/og-image.html --viewport 1200x630 --out og/out
  ```
  and copy the result to `public/og-image.png`. When the domain is known, make `og:image` absolute and add `og:url` and a canonical link in `index.html`.

## Motion and accessibility

Motion follows BRAND §11: `transform` and `opacity` only, `ease-soft`, 150 / 220 / 320 ms. The hero has one entrance on load (the headline rises without fading, so it paints at once); Features, How it works and Plans reveal once on scroll (30 ms stagger). Everything is visible without JavaScript or animation. `prefers-reduced-motion` turns movement into a short fade.

Every control is at least 44 px tall on touch, has a visible focus ring and a label; the UI fragments inside tiles are decorative (`aria-hidden`, `inert`) and described once with an accessible label.
