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

Routes: `/` (the landing), `/terms`, `/privacy`, `/cookies` (legal drafts laid out like Stripe's legal center: documents sidebar, last-updated line, summary box, numbered sections; marked "Draft — pending legal review" and `noindex`; text in `legal` in `copy.ts`).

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
    components/fragments/  small static app UI pieces (itinerary, map, wallet rows, check-in alert)
    components/demos/  the interactive demos inside the Features tiles, plus their shared
                       controls (ui.tsx: DemoButton, Segmented, Switch, Demo)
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
| `SHOW_BRAND_SWITCH` | Shows the settings button (top right of the nav and legal pages) that switches the page between the Rovai and Stelaris proposals (BRAND.md §15). Review tool: set to `false` before launch. |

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

**v1.1 motion set (approved December 14, 2026).** Each section has its own moment instead of one shared fade, all CSS in `src/index.css` (`.rv-*` classes, run once under a `useReveal()` container; timing per element with `--d`):

| Section | Moment |
| --- | --- |
| Hero (on load) | phone rises → passport row → postcard placed by hand → check-in notification arrives (the clay dot rings once) → date stamp pressed. ~0.9 s |
| Problem | the three papers drop onto the table one by one, then the answer line is drawn in |
| How it works | process: each step lights up, its text follows, the route draws on to the next step (240 ms per step) |
| Features | route lines draw, alerts arrive like notifications, "Passport recognized" and "Quote ready" are stamped |
| Two ways | the two tiles come in from opposite sides and meet at "or" |
| About · Trust | the photo is placed on its mat; trust items rise with their icons popping in |
| Final CTA | the route curve draws across the band and the mark is stamped |

New curve: `--ease-move` (strong ease-in-out) for lines that draw on screen. The **floating Join button** (`src/components/FloatingJoin.tsx`) shows only between the hero form and the final band, never opens anything by itself, and hides for good after a sign-up (`WAITLIST_JOINED_EVENT`). It opens the waitlist in a pop-up (the shared Sheet: bottom sheet on phones, scaled-in dialog on md+) with `source: 'popup'`, a value not in LANDING_SPEC §4's original list. Success stamps its check like a seal. Reduced motion: fades only, no lines drawing, no ring.

**Interactive sections (approved December 14, 2026).** Every section below the hero now has something to try; all demo text and data live in `play` in `src/content/copy.ts`:

| Section | What the visitor can do |
| --- | --- |
| Problem | "Put it all in Rovai" tidies the three scattered papers into one place (and back) |
| How it works | click any step (or let it play: 5 s per step, pauses on hover, focus, off-screen, and with the Pause button); each step has a live preview: trip wizard with a traveler stepper, a swipe deck, the itinerary, the check-in alert |
| Features | Itinerary: pick a day, switch List/Map, hover a stop to find its pin · Wallet: open a document, scan a ferry ticket · Swipe: drag, flick, buttons or arrow keys · Timeline: pick a date, tick stops done · Alerts: three switches and "Send a test alert" · Real travel team: approve the quote or request changes |
| Two ways | "Which sounds like you?" highlights a tile and links to that plan, which lights up in Plans |
| About | turn the postcard over for a note from the team |
| Trust | hold "Hold to reveal" for 1 s to show the masked passport number for 3 s |

The demos are real controls (buttons with `aria-pressed` / `aria-expanded`, switches, a keyboard-operable swipe deck with live announcements), not decorative pictures. Each sits in a labelled group. Content swaps use `swap-in` (rise + 2 px blur, 260 ms); with reduced motion they fade, lines don't draw and the autoplay stops. Each section below the hero hydrates on its own (a Suspense boundary in `App.tsx`), so the demos don't add one long task at load.

**Hover and scroll-linked motion (approved December 14, 2026).** All CSS, at the end of `src/index.css`:

| Kind | Where | What happens |
| --- | --- | --- |
| Hover | Plans cards, Two ways tiles, review cards (`.lift`) | the card lifts 6 px and its edge darkens |
| Hover | Problem papers (`.paper-lift`) | a scattered paper is picked up: straightened and raised 8 px |
| Hover | Trust items (`.trust-icon`) | the icon nods (scale 1.12, −8°) |
| Hover | Features tiles (`.tile-hover`) | edge darkens only: the tiles hold working demos, so they never move under the pointer |
| Scroll | Nav (`.scroll-route`) | a dashed route under the nav draws itself as the page is read |
| Scroll | Section headings (`.sl-head`) | rise 48 px into place as they come up the screen |
| Scroll | Features tiles (`.sl-tile`) | each grows into place (scale .92, 56 px) at its own scroll position |
| Scroll | Hero collage (`.sl-out`) | settles back (scale .94, opacity .35) as the hero leaves |
| Scroll | Final band (`.sl-band`) | opens out from scale .9 as it arrives |

Hover only applies where a pointer can hover (no sticky hover on phones). By request it has "a touch of luxury": slow and gliding, 600 ms in and 420 ms out with `--ease-lux` (`cubic-bezier(0.16, 1, 0.3, 1)`), tokens `--dur-lux-in` / `--dur-lux-out` in `brand/tokens.css`. Scroll moments use CSS scroll-driven animations (`animation-timeline`): they follow the scroll both ways, run off the main thread and never hijack the page; browsers without support keep the once-only reveals. Text never fades with the scroll (stopping halfway would leave it washed out and fail contrast), it only moves. No parallax. Reduced motion: no hover movement and no scroll-linked motion, the reading-progress route stays.

**Reviews (approved December 14, 2026; `src/sections/Reviews.tsx`, between Two ways and Plans).** One row of review cards glides sideways edge to edge (CSS animation, ~33 px/s, edges faded). Hovering the row doesn't stop it dead: its playback rate eases down to 0 in 700 ms and back up in 900 ms, and the card under the pointer lifts. A Pause button stops it for good (WCAG 2.2.2); on touch, holding a card pauses it. Reduced motion: a still, horizontally scrollable row.

**Hero orbit (approved December 14, 2026; `src/components/OrbitScene.tsx` + `src/sections/Hero.tsx`, CSS in the “Hero orbit” block of `src/index.css`).** Centered copy and form, then the itinerary phone inside a tilted ring of curved trip cards built from the demo data. Each card is cut into 7° strips on a cylinder (radius 340px); every strip has a front face and a plain back face with `backface-visibility: hidden`, so no JavaScript decides which side shows. The ring turns with one CSS animation (64s), pauses when the hero leaves the screen (IntersectionObserver), and is mounted on `requestIdleCallback` so the first paint never waits for it. The stage is drawn at 1000×560 and scaled to the column (never below 0.6). From 1280px: pinned check-in alert and postcard with dashed route lines and a traveling pulse, a circular stamp turning every 40s, and the proof line in the lower-left corner. Reduced motion: everything still, short fades. `VITE_NO_ORBIT=1` builds without the ring (used to compare Lighthouse runs).

> **The reviews are samples.** Rovai has no travelers yet, so the eight reviews in `reviews` (`src/content/copy.ts`) were written to show the layout. Each card shows a "Sample" tag and the section says so. Before launch, replace them with real reviews (with each person's permission, e.g. from María Paz's past clients or beta testers) and set `sample: false` on those, or set `SHOW_REVIEWS = false`. Don't publish invented reviews as real.

Every control is at least 44 px tall on touch, has a visible focus ring and a label.

## Brand preview (Rovai ↔ Stelaris)

The settings button in the nav switches the whole page between the two brand proposals, in this browser only (localStorage `rovai.brand`). How it works (`src/lib/brandPreview.ts`):

- **Colors and shadows:** `<html data-brand="stelaris">` swaps the tokens (`brand/tokens.css`, Stelaris block). An inline script in `index.html` applies the saved choice before the first paint.
- **Mark:** `RovaiMark` renders both marks; CSS shows the active one (`[data-brand-only]`).
- **Name:** every visible "Rovai" becomes "Stelaris" after the page loads, so the copy stays written once in `copy.ts`. Anything inside `[data-brand-keep]` is left alone.
- Tiles and buttons read their shadows from hooks (`--shadow-tile`, `--shadow-button`…): `none` for Rovai, the card shadows for Stelaris.
