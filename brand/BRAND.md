# ROVAI — Brand Parameters & Style Guide

> **Document 1 of 3.** The single reference for how Rovai looks, sounds and behaves.
> Used by `rovai/landing` and `rovai/prototype`. Values live in `brand/tokens.css` — this file explains them.
> Owner: Santiago Arias (ADDSTRATEGIC) with María Paz (Rovai). Version 1.1 — December 14, 2026 (v1.0: December 8, 2026; changes in §14).
> Status: **proposed direction, pending Paz’s approval** (see §13).

---

## 1. Where everything lives

```
rovai/
├── brand/                     ← shared brand foundation (this folder)
│   ├── BRAND.md               ← this guide: the rules
│   ├── tokens.css             ← the values: colors, type, radius, motion (Tailwind v4 @theme)
│   ├── logo/                  ← logo files (olive + white; vector pending from Paz)
│   └── references/            ← original mockups from Paz: STRUCTURE ONLY, not style
├── landing/                   ← marketing site + waitlist (React · TS · Tailwind)
│   └── LANDING_SPEC.md        ← document 2
├── prototype/                 ← clickable front-end prototype of the app
│   └── PROTOTYPE_SPEC.md      ← document 3
└── prompts/                   ← the three build prompts
```

**Rule:** colors, fonts, radii, shadows and motion come only from `tokens.css`. No hex values in components. If a value is missing, add it to `tokens.css` first.

---

## 2. Brand essentials

| | |
|---|---|
| **Name** | Rovai (always written “Rovai” in text; “ROVAI” only inside the logo lockup) |
| **Tagline** | Your journey, perfectly mapped. |
| **What it is** | A web app that keeps a whole trip in one place (AI-assisted planning, hotels and transport, a document wallet and a day-by-day timeline) with a real travel team behind it for members. |
| **Who it is for** | U.S.-based travelers who take several trips a year and want them organized: busy professionals, couples and families, and people who used to rely on a travel agent. |
| **Founder** | María Paz, a travel-industry professional who is now independent. |
| **Language** | English (v1). |
| **Plans** | Free · Member US$59.99/mo · Premium US$199.99/mo (paid plans switch on after the LLC and Florida Seller of Travel registration). |

**Positioning line:** *The calm, organized way to travel, planned by you or by us.*

---

## 3. Style concept — “Field Notes”

Most travel brands look alike: saturated blue skies, sunset hero photos, teal and coral gradients, big shadows, emoji. **Rovai deliberately goes the other way.**

Rovai should feel like a **well-kept travel journal or a leather passport folder**: quiet, warm, tidy and trustworthy. It is minimal, homey (*casero*) and professional at the same time.

| Rovai is | Rovai is not |
|---|---|
| Calm, sober, warm | Loud, hype, “adventure awaits!” |
| Olive, paper and ink | Teal/mint, ocean blue, neon, gradients |
| Bento grid of tidy tiles, with a touch of frosted glass over a textured page | Floating glass everywhere, heavy shadows, neon glows |
| Serif headings + clean sans | Generic geometric sans everywhere |
| Real, natural photos used sparingly | Wall-to-wall stock sunsets |
| Hairlines, stamps, dashed route lines | 3D icons, emoji, colorful icon sets |

### Signature details (use them, but lightly)
1. **Bento grid.** Content sits in tiles of different sizes on one grid. Tiles are flat, with a 1px hairline border and `rounded-lg`.
2. **Dashed route line.** It comes from the paper-plane path on the original logo. Use it to connect steps: how-it-works, the wizard stepper, the timeline, and the trip status.
3. **Passport stamp.** Small mono uppercase labels with an outlined border (`.stamp`). Use them for statuses, tags and “Early access”.
4. **Postcard photos.** Photos sit in a thin surface-colored mat (6px), `rounded-md`, sometimes with a stamp overlapping a corner.
5. **Monospace for codes.** Use mono for confirmation numbers, flight codes, passport numbers (masked) and booking references.
6. **Paper grain.** *(v1.1)* The whole landing background carries a visible paper texture, so the page never reads as flat. It stays a texture, not a picture: low contrast, neutral (olive/ink tint only), never behind body text without a tile in between. Large empty areas may carry a slightly stronger grain than the rest.
7. **Frosted tiles.** *(v1.1)* Some tiles are lightly frosted (see §7) so they stand apart from the textured page. One touch, not the default: solid surface tiles stay the majority.

---

## 4. Color

Olive and warm paper whites carry 90% of every screen. Ink is for text. Clay is the single warm accent.

| Role | Token | Hex | Use |
|---|---|---|---|
| Page background | `paper` | `#F6F4EE` | Every page and app background |
| Card / tile | `surface` | `#FFFEFB` | Bento tiles, cards, sheets, inputs |
| Well | `sunken` | `#EEEBE2` | Segmented control track, inactive areas, skeletons |
| Hairline | `line` | `#E2DED3` | Borders and dividers (1px) |
| Hairline strong | `line-strong` | `#CFCAB9` | Hover borders, input borders |
| Text | `ink` | `#1E2117` | Headings and body |
| Text secondary | `ink-2` | `#4A4E40` | Supporting text, icons |
| Text meta | `ink-3` | `#686C5D` | Captions, timestamps, placeholders |
| **Brand** | `olive-600` | `#565F2D` | Primary buttons, links, active nav, logo |
| Brand core | `olive-500` | `#6C763A` | Illustrations, charts, progress |
| Brand dark | `olive-700` | `#434A24` | Pressed state, dark brand blocks (footer, CTA band) |
| Brand tints | `olive-50…200` | `#F3F4EA…#C9CFA6` | Selected rows, chips, highlights |
| Accent | `clay` | `#B4643C` | Like/heart, “new” dot, one highlight per view. Never small text |
| Stamp fill | `sand` | `#E4D8BF` | Stamp/tag fills, postcard mats on dark |

**Status:**
- **success:** olive.
- **warning:** `#7D5D0E` on `#F5ECD6`.
- **danger:** `#A33F2C` on `#F6E3DE`.
- **info:** `#4F6070` on `#E5EAEE`.

**Travel advisory levels:**

| Level | Meaning | Color |
|---|---|---|
| 1 | Exercise normal precautions | olive |
| 2 | Exercise increased caution | ochre |
| 3 | Reconsider travel | clay |
| 4 | Do not travel | brick |

**Proportion guide per screen:** ~70% paper/surface · ~20% ink · ~8% olive · ≤2% clay.

**Contrast (checked, WCAG AA):**
- ink/paper 14.9:1
- ink-2/paper 7.8:1
- ink-3/paper 4.9:1
- white/olive-600 6.8:1
- olive-600/paper 6.2:1
- warning 5.2:1
- danger 5.1:1

**Dark mode:** not in v1. The tokens are named by role, so a dark theme can be added later by remapping them.

---

## 5. Typography

| Role | Font | Weights | Where |
|---|---|---|---|
| Display / headings | **Fraunces** (variable; `SOFT 50`, `WONK 0`) | 400–500, italic for one accent word | H1–H3, hero, big numbers, empty-state titles |
| UI / body | **Instrument Sans** | 400, 500, 600 | Everything else: body, buttons, labels, nav |
| Data | **JetBrains Mono** | 400, 500 | Codes, confirmation #, flight numbers, stamps |

All three are free on Google Fonts. Self-host them through Fontsource packages when available, or load them from Google Fonts with `display=swap`.

**Scale (px):** 12 · 14 · 16 (body) · 18 · 20 · 24 · 32 · 40 · 56 · 72 (landing hero only).

**Rules:**
- **Case:** sentence case everywhere: headings, buttons, labels. Uppercase only inside stamps and tiny eyebrow labels (mono, tracked +0.08em).
- **Tracking:** headings −0.02em; body normal.
- **Weight:** headings use weight 450 in Fraunces. Don’t bold serif headlines.
- **Width:** max ~68 characters per line for body text.
- **Numbers:** use tabular figures (`tabular-nums`) for prices, times and dates in lists.

---

## 6. Logo

The mark is a **compass rose with a location pin**, inside a fine ring, with the **ROVAI** wordmark in spaced serif capitals.

| Version | File | Use on |
|---|---|---|
| Olive | `logo/rovai-logo-olive.png` | paper, surface, any light background (default) |
| White | `logo/rovai-logo-white.png` | olive-700/800, ink, photos with a dark overlay |

- **Color change:** the original files are mint green. In this direction the logo is **olive-600**. Paz needs to approve this recolor.
- **Files are temporary:** the current PNGs were recolored from a small raster. **We need the original vector (SVG/AI/PDF) from Paz** before launch.
- **Clear space:** keep at least the height of the pin head on every side.
- **Minimum size:** mark alone 24px; full lockup 96px wide.
- **App header:** the mark alone (28–32px) plus “Rovai” set in Fraunces. Use the full lockup only on the landing hero, auth screens and footer.
- **Don’t:**
  - use mint/teal or gradients;
  - add shadows or outlines;
  - stretch or rotate the logo;
  - put it on busy photos without an overlay;
  - recreate the wordmark in another font.

---

## 7. Layout — minimalist bento grid

- **Grid:**
  - desktop: 12 columns, max width 1200px, 16px gutters;
  - tablet: 6 columns;
  - mobile: 4 columns, 12px gutters, 16px side padding.
- **Spacing scale (4px base):** 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 56 · 80 · 120.
  - Inside tiles: 20–24px.
  - Between tiles: 12–16px.
  - Between landing sections: 80–120px.
- **Bento tiles:** `bg-surface border border-line rounded-lg`. Tile sizes are 1×1, 2×1, 1×2 and 2×2 on the grid. A screen should mix sizes, not show a row of identical cards.
- **Tile contrast against the page** *(v1.1)*: because the page is textured, tiles must clearly separate from it. They may carry one soft, low resting shadow (`shadow-tile`, small offset, short blur, olive/ink tint, never a wide glow) on top of the hairline.
- **Frosted tile** *(v1.1)*: a translucent surface (`surface` at roughly 70–85% opacity) with a backdrop blur of 12px or less, a hairline border (a light inner highlight is allowed) and `shadow-tile`. Use it for a few feature tiles per section, never for every tile, never stacked glass on glass, and never under long body text. Text on it must still pass WCAG AA against the worst background it can sit on. With `prefers-reduced-transparency`, frosted tiles fall back to the solid surface.
- **Hierarchy comes first from size, position and whitespace;** color, the frosted finish and the resting shadow only support it.
- **Radius:**
  - tiles and cards: `lg` (20px);
  - buttons, rows and photos: `md` (14px);
  - inputs: `sm` (10px);
  - chips and avatars: `full`;
  - modals and hero tiles: `xl` (28px).
- **Elevation:** *(v1.1)* three levels. Flat for rows, chips and inline elements; `shadow-tile` for tiles and frosted tiles; `shadow-overlay` for things that float: menus, sheets, dialogs, pop-ups, toasts and the swipe card. New values go into `tokens.css` first (§2 rule).
- **Breakpoints:** 360 · 390 (design base for mobile) · 768 · 1024 (sidebar appears) · 1280 · 1440.

---

## 8. Components (shared vocabulary)

| Component | Spec |
|---|---|
| **Button: primary** | `bg-olive-600 text-white`, height 44 (mobile) / 40 (desktop), `rounded-md`, 600 weight. Hover `olive-700`; press scale .98 |
| **Button: secondary** | `bg-surface border border-line-strong text-ink`; hover `bg-sunken` |
| **Button: ghost** | text `olive-600`, no border; hover `bg-olive-50` |
| **Button: destructive** | `text-danger`, outlined; filled only inside a confirm dialog |
| **Icon button** | 40×40 (44 on mobile), `rounded-full`, ghost style |
| **Input** | `bg-surface border border-line-strong rounded-sm` h-44, label above (14px, ink-2), helper/error below. Focus: border `olive-500` + ring `olive-200` |
| **Chip / filter** | `rounded-full border border-line px-3 h-8`; selected = `bg-olive-600 text-white` |
| **Stamp** | `.stamp`, used for status tags, plan badges and “Early access” |
| **Segmented control** | Track `bg-sunken rounded-full`; active segment `bg-surface` + hairline |
| **Tabs** | Text tabs with a 2px olive underline on the active tab |
| **Stepper** | Numbered circles joined by a dashed route line; done = olive fill + check |
| **List row** | 56–64px, leading icon in a 36px `bg-olive-50` circle, trailing chevron |
| **Bento tile** | See §7 |
| **Sheet / dialog** | `bg-surface rounded-xl shadow-overlay`; mobile sheets slide up from the bottom |
| **Toast** | Ink background, white text, bottom-center, 4s (Sonner is fine) |
| **Empty state** | Fraunces title + one line + one primary action + a small line illustration (olive, 1.5px stroke) |
| **Skeleton** | `bg-sunken` blocks with a soft shimmer (respects reduced motion) |

- **Icons:** Lucide, 1.5px stroke, 20px (16px in dense lists), `ink-2`. Status icons sit in tinted circles (e.g. `bg-olive-50 text-olive-600`).
- **The old mockups’ multicolor icons (red, blue, orange) are replaced** by this monochrome approach.

---

## 9. Imagery

- **Style:**
  - real travel photography with natural, warm light;
  - quiet places and textures (streets, tables, windows, landscapes);
  - people seen from behind or in detail, never posed stock smiles.
- **Grade:** slightly desaturated (~15%) with a warm tone, so photos sit comfortably next to olive.
- **Framing:** postcard style inside tiles. Never full-bleed behind text unless there is an ink overlay at ≥60%.
- **Prototype:** Unsplash placeholders, credited in code comments. Launch photos need licensing or Paz’s own photos.
- **Maps:** a stylized flat SVG map (paper background, olive route, ink pins). No live map in the prototype.
- **Illustrations:** thin line drawings (1.5px olive), sparse. No 3D, no blobs.

---

## 10. Voice & copy

Rovai speaks like **a well-traveled friend who keeps your papers in order**: calm, warm, precise and brief.

- **Short sentences.** Use “you” and “we”; the team is a real “we”.
- **Avoid:**
  - travel clichés (“wanderlust”, “adventure awaits”, “unforgettable”);
  - exclamation marks;
  - emoji in the UI.
- **Be specific:** “Check-in opens in 24 hours for AA123”, not “Don’t forget your flight!”.
- **Errors:** they say what happened and what to do next. Example: “We couldn’t read this document. Try a clearer photo or choose the type yourself.”
- **Dates:**
  - ranges: “May 20 – 27, 2027”;
  - times: “10:45 AM”.
- **Prices:** “US$59.99 / month” on the landing; “$59.99/mo” inside the app.

**Key labels:**
- Join the waitlist
- Plan a trip
- Run itinerary
- Save trip
- Let Rovai handle it
- Approve
- Request changes
- Add document
- Scan document
- View on map

---

## 11. Motion

Motion follows **Emil Kowalski’s principles**: fast and purposeful. *(v1.1)* The landing is meant to feel interactive: every section has one interactive element or one scroll moment (see below), and that moment has a job: it shows a step, a state or how the product works.

| Interaction | Spec |
|---|---|
| **Durations** | 150ms (hover/press) · 220ms (enter/exit, toggles) · 320ms (sheets, page transitions) |
| **Easing** | `ease-soft` = `cubic-bezier(0.23, 1, 0.32, 1)` for most things. No bounce, no parallax. Animate only `transform` and `opacity` |
| **Enter** | fade + 4–8px rise |
| **Press** | scale .98 |
| **Lists** | stagger 30ms, max 6 items |
| **Swipe card** | follows the finger or mouse with drag. Past the threshold it flies out with a slight rotation (±8°); below it, it springs back. Buttons trigger the same motion. Keyboard: ← discard, → keep |
| **Scroll reveal** *(v1.1)* | Sections and tiles enter as they come into view: fade + 8–16px rise, or a `clip-path` wipe for photos and route lines. Once per element; content is visible by default (no blank page without JavaScript) |
| **Scroll sequence** *(v1.1)* | Step-by-step content (how it works, the trip timeline, the member process) can reveal one step at a time as the visitor scrolls, and the dashed route line can draw itself in step with the scroll. Scrolling back reverses it; nothing scroll-jacks the page |
| **Pop-up** *(v1.1)* | Dialogs and pop-ups (including the waitlist pop-up) enter with fade + scale .96 → 1 in 220–320ms with `ease-soft`, from the center (desktop) or sliding up (mobile sheet); exit faster than they enter |
| **Interactive moments** *(v1.1)* | Hover, tap, drag and toggles on product fragments (e.g. itinerary ↔ map, swipe card, timeline days) respond within 150ms; they must also work by keyboard |
| **Properties** *(v1.1)* | `transform` and `opacity` first; `clip-path` for reveals; `backdrop-filter` only on frosted tiles and overlays, never animated. Still no bounce and no parallax |
| **Reduced motion** | `prefers-reduced-motion` turns all of this into instant fades; scroll sequences show every step at once |

---

## 12. Accessibility baseline

- WCAG 2.1 AA contrast (checked above).
- Visible focus ring.
- Touch targets ≥ 44px.
- Every input has a label.
- Icons have `aria-label`s when they stand alone.
- Photos have `alt` text.
- The whole flow works by keyboard, including swipe (← / →).
- Never use color alone for status: always icon + text.

---

## 13. Decisions & materials needed from Paz

**To approve:**
1. The “Field Notes” direction: olive + paper, bento grid, serif headings, plus the v1.1 changes in §14 (textured page, frosted tiles, scroll and pop-up motion).
2. Recoloring the logo from mint to olive.
3. The fonts: Fraunces + Instrument Sans + JetBrains Mono.

**To send:**
4. Original logo files in vector (SVG, AI or PDF).
5. Founder photo and a short bio / founding story (landing “Who we are”).
6. Photos she owns or prefers, or approval to use licensed stock.
7. Contact email, social handles and the legal name for the footer.
8. Whether planned prices are shown on the landing or listed as “coming soon”.
9. Her vocabulary for trip statuses and the steps of the member process.
10. Destinations and activities she wants featured, and one real (anonymized) trip to use as demo data.
11. Premium agent hours and time zone (weekdays).

---

## 15. Alternate proposal: Stelaris (preview)

The project team proposed a second brand, **Stelaris**, to compare against Rovai. Both live in the same code so they can be switched without keeping two copies.

- **What changes:** the name, the mark (a four-point star in a fine ring), the colors and the elevation. Layout, type, radii and motion stay the same.
- **Colors:** matte navy instead of olive (the token *names* stay `olive-*` so components don't change), a cool mist paper, champagne chips and photo mats, and a muted brass accent. Values in `tokens.css`, block `:root[data-brand="stelaris"]`. Contrast: ink-3 on paper ≈ 5:1, white on olive-600 ≈ 9:1.
- **Elevation:** soft raised cards (`shadow-card`, a light top-left highlight plus a short ink shadow) and buttons with a small shadow, where Rovai stays flat.
- **How to switch:** `<html data-brand="stelaris">`. In the app: Profile → Preferences → App brand. On the landing: the settings button at the top right of the nav (`SHOW_BRAND_SWITCH` in `landing/src/content/copy.ts`; review tool only, off before launch).
- **Pending:** the Stelaris vector mark (the landing uses a trace from the proposal screenshot), and the decision on which proposal (or which parts of each) goes forward.

---

## 14. Changelog

**v1.1 — December 14, 2026** (requested by Santiago Arias, pending Paz’s approval):
- §15 (new): Stelaris, the alternate brand proposal, documented as a switchable preview.
- §3: the “is / is not” row and signature details now allow a textured page background everywhere (Paper grain) and a touch of frosted glass on tiles (Frosted tiles). Glass everywhere and heavy shadows stay out.
- §7: tiles may carry a soft resting shadow (`shadow-tile`) for contrast against the texture; new Frosted tile spec; elevation goes from two levels to three.
- §11: the landing gets an interactive or scroll moment in every section; new rules for scroll reveal, scroll sequences, pop-ups and interactive moments; `clip-path` allowed for reveals. No bounce and no parallax still apply.
- §11 motion set (approved by Santiago, December 14, 2026): one moment per section, listed in `landing/README.md` (Motion and accessibility). New curve `--ease-move` (`cubic-bezier(0.77, 0, 0.175, 1)`) for lines drawing on screen; stamps land with `stamp-press` (scale 1.22 → 1, no overshoot). A floating Join button opens the waitlist in a pop-up; it never opens by itself and hides after a sign-up.
- §11 interactive sections (approved by Santiago, December 14, 2026): every section below the hero has a control the visitor can use (Features tiles are working demos, How it works is a clickable, self-playing walkthrough, Two ways points to a plan, a flip postcard in About, hold-to-reveal in Trust). List in `landing/README.md`. Content swaps rise 6 px with a 2 px blur; press-and-hold fills over 1 s and snaps back in 200 ms.
- §11 hover and scroll-linked motion (approved by Santiago, December 14, 2026): cards lift 4px on hover (pointer devices only, 150ms); a dashed reading-progress route under the nav; headings, Features tiles and the final band finish arriving in step with the scroll, the hero collage settles back as it leaves. Transform only for anything with text (no fading text); no parallax. List in `landing/README.md`.
- §15: the alternate proposal is named **Stelaris** (earlier spelled Estelaris).
- §11 hover, "a touch of luxury" (Santiago, December 14, 2026): card hover is slower and gliding instead of 150ms: 600ms in, 420ms out, `--ease-lux` (`cubic-bezier(0.16, 1, 0.3, 1)`); cards lift 6px. Press feedback stays at 150ms.
- New section, Reviews (approved by Santiago, December 14, 2026): a gliding row of review cards that eases to a stop on hover, with a Pause button. Its reviews are **samples** marked "Sample" on every card until real reviews (with permission) replace them; invented reviews are never shown as real.
- Hero “orbit” (approved by Santiago, December 14, 2026; LANDING_SPEC §3.2): centered copy and form, the itinerary phone inside a tilted ring of curved trip cards that turns slowly (64s a turn, CSS only, paused off screen), pinned notes joined by dashed route lines and a slowly turning circular stamp. Adapted to the brand: Fraunces, paper and olive, real demo fragments, no bounce, no invented user counts or faces. A slow, continuous turn is allowed here as the hero's one decorative motion; reduced motion stops it.
- Concrete values (`shadow-tile`, blur, grain strength) are set in `tokens.css` when each change is built, from the references Santiago sends per area.

**v1.0 — December 8, 2026:** first version.
