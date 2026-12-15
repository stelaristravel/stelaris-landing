# Rovai app: handoff from the landing v1.1

> **Read this first when building the app** (`rovai/prototype`, PROTOTYPE_SPEC). It lists everything the
> landing added in v1.1, what the app takes from it, where to take it from, what to add, and what to leave
> out. It is written so the app can apply it directly, without a briefing.
>
> Read it together with `brand/BRAND.md` (the rules) and `brand/tokens.css` (the values). Where this file
> and BRAND.md differ, **this file is newer** (December 14, 2026); BRAND.md still has to be updated for the
> points marked *BRAND update pending*.
>
> Source of every file named below: the `rovai-landing` repo, folder `landing/` (React 19 · TypeScript ·
> Tailwind v4 · Vite). Paths are relative to `landing/` unless they start with `brand/`.

---

## 0. The short version

1. Copy `brand/tokens.css` and the fonts as they are (§2).
2. Add the brand switch the app's way: `data-brand` on `<html>`, set before first paint, chosen in
   Profile → Preferences → App brand (§3).
3. Add the base CSS: page background, tile washes, text reveal, hover lift and the small motion moments
   (§4, §5). The snippets in this file are ready to paste; tokenize the wash colors as shown.
4. Port the components in §6. They were built from Paz's app mockups, so they are app screens with demo
   data: swap the data for real state.
5. Use the luxury motion only where a screen is seen rarely (§5.1). Everyday app actions stay fast.
6. Leave out everything in §8 (marketing-only pieces).
7. Check the budget in §9 before shipping.

---

## 1. What changed in v1.1 (full list)

| Area | Change | Where in the landing |
|---|---|---|
| Brand | Second brand proposal **Stelaris** (matte navy, mist paper, brass accent, raised cards), switchable live | `brand/tokens.css` (block `:root[data-brand="stelaris"]`), `src/lib/brandPreview.ts`, `src/components/BrandSwitch.tsx`, `src/components/RovaiMark.tsx` |
| Brand | Paper grain on the page, frosted tiles allowed, three elevation levels | `brand/tokens.css` (`paper-grain`, shadow hooks), BRAND §3, §7 |
| Visual | **Page background gradient** ("horizon") with a tone per brand, paper grain on top | `src/index.css`, `body::before` / `body::after` |
| Visual | **Tile washes**: six soft watercolor tints behind card content | `src/index.css` (`.tile-wash-*`), `src/components/BentoTile.tsx` (`wash` prop) |
| Motion | New easing tokens `--ease-move`, `--ease-lux`; durations `--dur-lux-in/out` | `brand/tokens.css` |
| Motion | **Text reveal**: headings word by word, paragraphs as a block (blur → sharp, rise, fade) | `src/components/TextReveal.tsx`, `src/index.css` (`tx-lux-in`) |
| Motion | **Luxury hover**: cards lift 6px, slow in (600ms) and quicker out (420ms) | `src/index.css` (`.lift`, `.paper-lift`, `.trust-icon`) |
| Motion | Moments per section: stamps pressed, notifications arriving, routes drawing, papers dropping, photos placed | `src/index.css` (`.rv-*`, `stamp-press`, `notify-in`, `route-draw`, `paper-drop`, `photo-place`) |
| Motion | Content swaps with a 2px blur (`swap-in`), pop-ups that scale in (`pop-in`) | `src/index.css` |
| Motion | Scroll-linked moments (reading-progress route, tiles growing in) | `src/index.css`, end of file (`.sl-*`, `.scroll-route`) |
| Interface | Every section has a working demo: itinerary (list/map), wallet (open, scan), swipe deck, timeline, alerts switches, quote approval, hold-to-reveal passport | `src/components/demos/*`, `src/components/fragments/*` |
| Interface | Hero "orbit": phone inside a turning ring of trip cards | `src/components/OrbitScene.tsx` (marketing only, see §8) |
| Interface | Reviews marquee with sample reviews | `src/sections/Reviews.tsx` (marketing only) |
| Interface | Floating "Join" button + waitlist pop-up | `src/components/FloatingJoin.tsx`, `src/components/Sheet.tsx` |
| Forms | **One field for email or phone**, detected and normalized | `src/lib/waitlist.ts` (`detectContactType`), `src/components/WaitlistInline.tsx` |
| Footer | Credit "Developed in collaboration with ADDSTRATEGIC" | `src/sections/Footer.tsx`, `src/content/copy.ts` |
| Fix | Brand name swap waits for hydration (Stelaris mode threw React error #418) | `src/lib/brandPreview.ts` |

---

## 2. Take as they are

| What | From | Notes |
|---|---|---|
| All design tokens, both brands | `brand/tokens.css` | Tailwind v4 `@theme`. Import it after `tailwindcss`. Never hard-code a hex in a component. |
| Fonts | `src/styles/fonts.css` + packages `@fontsource-variable/fraunces`, `@fontsource-variable/instrument-sans`, `@fontsource-variable/jetbrains-mono` | Fraunces `full` + `full-italic` (SOFT 50, WONK 0 come from `--font-display`). |
| Base layer | `src/index.css`, the `@layer base` block at the top (headings, `text-wrap`, focus ring, selection, `[data-brand-only]`) | Keep `scroll-behavior` only if the app has long pages. |
| `cn()` helper | `src/lib/cn.ts` | Used by every component. |
| Icons | `lucide-react`, stroke 1.5 | `src/components/fragments/icons.tsx` maps the demo data keys to icons. |

---

## 3. Brands: Rovai and Stelaris

**What switches:** colors and elevation only. Layout, type, radii and motion are the same in both.

| | Rovai (default) | Stelaris |
|---|---|---|
| Primary (`olive-600`) | olive `#565f2d` | matte navy `#34486A` |
| Paper / surface | warm `#f6f4ee` / `#fffefb` | cool mist `#F1F2F4` / `#FCFCFD` |
| Accent (`clay`) | clay `#b4643c` | muted brass `#9C7A4C` |
| Chips, mats (`sand`) | sand `#e4d8bf` | champagne `#E6E0D4` |
| Cards | flat, 1px hairline | raised: `--shadow-card` (top-left highlight + short ink shadow) |
| Buttons | flat | small shadow (`--shadow-button`, `--shadow-button-hover`) |
| Mark | compass rose with a pin | four-point star in a fine ring |
| Background horizon | olive / sage | periwinkle / lavender |

Token **names stay `olive-*`** in Stelaris, so components never change. All values are in `brand/tokens.css`.

**How to build it in the app:**

1. `<html data-brand="stelaris">` switches everything; no attribute = Rovai.
2. Set the attribute **before first paint** with a tiny inline script in `index.html`, reading the saved
   choice (key `rovai.brand`; migrate a legacy `'estelaris'` value to `'stelaris'`). Copy the script from
   `landing/index.html`.
3. Persist the choice per user (localStorage now; the user profile once there is a backend). Setting:
   **Profile → Preferences → App brand**.
4. **Marks:** render both marks and let CSS show one (`[data-brand-only="rovai"|"stelaris"]`, rules in the
   base layer). Copy `src/components/RovaiMark.tsx` (Stelaris mark is a placeholder trace until the vector
   arrives).
5. **The name:** in the app, read the brand from a React context (`useBrand()` pattern in
   `src/lib/brandPreview.ts`) and render the name from it. **Don't copy the landing's DOM text swap**
   (`swapName` + MutationObserver): it's a preview shortcut for a prerendered page, it renamed text React
   hadn't hydrated yet and caused hydration errors. The app has no reason to touch the DOM behind React.
6. `theme-color` meta per brand: values in `BRANDS` in `src/lib/brandPreview.ts`.

**Pending (BRAND §13, §15):** which brand goes forward, Paz's approval, the vector marks.

---

## 4. Visual additions

### 4.1 Page background ("horizon")

A soft curved glow rising from the bottom of the screen, tinted per brand, with the paper grain on top.
It's what gives the pages depth without photos.

**Add** (paste into the base layer; colors are per brand variables):

```css
:root {
  --bg-horizon-core: rgb(128 142 82 / 0.3);
  --bg-horizon-mid: rgb(196 204 156 / 0.24);
  --bg-horizon-side: rgb(168 178 122 / 0.2);
}
:root[data-brand='stelaris'] {
  --bg-horizon-core: rgb(144 152 246 / 0.34);
  --bg-horizon-mid: rgb(174 181 252 / 0.16);
  --bg-horizon-side: rgb(156 164 248 / 0.22);
}
body { position: relative; isolation: isolate; background-color: var(--color-paper); }
body::before {
  content: ''; position: fixed; inset: 0; z-index: -2; pointer-events: none;
  background:
    radial-gradient(128% 76% at 50% 6%, var(--color-paper) 46%, transparent 86%),
    radial-gradient(118% 62% at 50% 106%, var(--bg-horizon-core) 0%, var(--bg-horizon-mid) 44%, transparent 78%),
    radial-gradient(62% 50% at 8% 96%, var(--bg-horizon-side) 0%, transparent 72%),
    radial-gradient(62% 50% at 92% 96%, var(--bg-horizon-side) 0%, transparent 72%);
}
/* Paper grain over the glow: copy the 64px PNG data URL from landing/src/index.css (body::after). */
body::after {
  content: ''; position: fixed; inset: 0; z-index: -1; pointer-events: none;
  opacity: 0.04; background-image: url('data:image/png;base64,…'); background-size: 64px 64px;
}
```

**App rules:**
- Use it on the **app shell background** (auth, onboarding, trip overview, empty states). On dense screens
  (wallet list, timeline, settings) it sits behind solid surfaces, which is fine; never put text directly on
  the glow without a tile.
- **Never animate it** and never put `backdrop-filter` over the whole screen on top of it.
- **One grain only.** The landing also has `.paper-grain` on some sections; in the app use the body grain
  and drop `.paper-grain` from screens, or the texture doubles.
- **Cost:** with a free CPU it costs nothing measurable. Under heavy CPU load (Lighthouse mobile on a busy
  machine) removing it saved up to ~500ms of blocking time. If the app targets low-end phones, keep it but
  test there first; the cheap fallback is `background: var(--color-paper)` with the grain only.
- *Move the six `--bg-horizon-*` values into `brand/tokens.css`* (they are in `landing/src/index.css` today).

### 4.2 Tile washes

Six soft watercolor tints, layered behind a card's content with `::before`, so text and controls stay sharp.
Used on: Features tiles, Two ways tiles, Plans cards, About tile, Problem papers, review cards.

| Wash | Feel | Use in the app for |
|---|---|---|
| `sand` | warm ochre | trip overview cards, "upcoming trip" |
| `olive` | soft sage | itinerary / day cards, the primary card of a screen |
| `mist` | pearl | wallet document cards, neutral info |
| `clay` | blush | one highlight per screen at most (like clay itself) |
| `slate` | periwinkle | alerts / advisories card, Stelaris-leaning screens |
| `dark` | luminous mist on olive-700 | the dark "Member" / team card |

**Add**: copy the `.tile-wash` + `.tile-wash-*` block from the end of `landing/src/index.css` and the `wash`
prop from `src/components/BentoTile.tsx` (`<BentoTile wash="olive">`). Before pasting, **tokenize the
colors** so they follow the brand (today they are fixed `rgb()` values, and `slate` stays periwinkle even
in Rovai):

```css
/* brand/tokens.css, :root (Rovai) — same names redefined under :root[data-brand="stelaris"] */
--wash-sand-1: rgb(228 192 132 / 0.24);  --wash-sand-2: rgb(228 216 191 / 0.26);
--wash-olive-1: rgb(134 150 92 / 0.17);  --wash-olive-2: rgb(201 207 166 / 0.24);
--wash-mist-1: rgb(202 209 224 / 0.24);  --wash-mist-2: rgb(226 222 211 / 0.26);
--wash-clay-1: rgb(216 160 134 / 0.2);   --wash-clay-2: rgb(236 214 198 / 0.24);
--wash-slate-1: rgb(138 152 232 / 0.17); --wash-slate-2: rgb(186 196 244 / 0.2);
```

Then each `.tile-wash-*` uses `var(--wash-*-1)` / `var(--wash-*-2)` in its two radial gradients (keep the
positions and stops from the landing).

**App rules:**
- **One washed card per group**, not every card. A list of 10 washed cards is noise; the hierarchy must
  still come from size and position (BRAND §7).
- **Never** on: list rows, table rows, inputs, buttons, chips, sheets/modals with long text, toasts.
- Washes are static. Don't animate them or change them on hover.
- Cost: one extra painted layer per card, no JavaScript. Fine for a screen's few hero cards.

### 4.3 Elevation and frosted tiles

- Use the hooks, never raw shadows: `shadow-(--shadow-tile)` on tiles, `--shadow-tile-dark` on olive
  tiles, `--shadow-overlay` on menus/sheets/dialogs/toasts. Rovai keeps them `none` (flat); Stelaris fills
  them with the raised card shadow.
- Frosted tile (BRAND §7): surface at 70–85% + blur ≤ 12px + hairline. A few per screen, never glass on
  glass, never under long text, solid fallback with `prefers-reduced-transparency`.

---

## 5. Motion: the luxury feel without slowing the app

### 5.1 The rule that keeps the app fast

The landing is seen once; the app is used every day. **Luxury motion goes on rare moments; everyday
actions stay at 150–220ms or have no animation.**

| How often the user sees it | Motion | Examples |
|---|---|---|
| Many times a day | none, or 150ms ease-soft (press, toggle, row select) | switching tabs, ticking a stop done, opening a wallet item, typing |
| A few times a day | 220–320ms ease-soft (`swap-in`, `pop-in`, sheets) | changing day in the itinerary, opening a sheet, list → map |
| Rare / first time | the luxury set: text reveal, 600ms hover glide, stamps, routes drawing | onboarding, first open of a new trip, "trip created", "quote approved", plan upgrade, empty states |

Keyboard-triggered actions never animate.

### 5.2 Tokens (already in `brand/tokens.css`)

| Token | Value | Use |
|---|---|---|
| `--ease-soft` | `cubic-bezier(0.23, 1, 0.32, 1)` | default for everything |
| `--ease-move` | `cubic-bezier(0.77, 0, 0.175, 1)` | things moving on screen: routes drawing, step to step |
| `--ease-lux` | `cubic-bezier(0.16, 1, 0.3, 1)` | luxury glide: hover lift, text reveal |
| `--dur-fast` / `--dur-base` / `--dur-slow` | 150 / 220 / 320ms | press · enter/exit · sheets |
| `--dur-lux-in` / `--dur-lux-out` | 600 / 420ms | hover lift in / out (out is faster) |
| `--stagger` | 30ms | lists, max 6 items |

All of them drop to ~120ms or 0 with `prefers-reduced-motion` (already in `tokens.css`). No bounce, no
parallax, `transform`/`opacity` first, `clip-path` for reveals, `backdrop-filter` never animated.

### 5.3 Text reveal

Headings appear word by word, from a soft blur into focus with a small rise; paragraphs do the same as one
block. It's the signature of the v1.1 feel.

**Take:** `src/components/TextReveal.tsx` (self-contained, needs only `cn`) and the "Luxury text reveal"
block in `src/index.css` (`tx-lux-in`, `.tx-word`, `.tx-block`, `[data-tx]`, reduced-motion rules).

```tsx
<TextReveal as="h1" mode="mount" variant="words">Your trips</TextReveal>
<TextReveal as="p" mode="mount" variant="block" delay={160}>Three coming up this spring.</TextReveal>
```

| Prop | Landing default | App setting |
|---|---|---|
| `variant` | `words` (headings) · `block` (paragraphs) | same |
| `mode` | `mount` (plays on load) · `scroll` (plays once when it scrolls in) | **`mount`**, and only on the first visit of a screen in a session; `scroll` only on long read-through pages (onboarding, plans) |
| `stagger` | 48–55ms per word | 40–48ms |
| `duration` | 820–920ms | 600–700ms (shorter in the app) |

**App rules:**
- Only on the **page title + its lead line** of a screen, and on empty states, onboarding and celebration
  screens. **Never** on list items, card content, numbers, prices, dates, form labels, toasts or anything
  that re-renders with data.
- Don't replay it when the user comes back to a screen or switches tabs (keep a "seen" flag per route).
- Words are capped at 14 staggered steps (`MAX_WORD_INDEX`); keep titles short anyway.
- It animates `filter: blur`, which repaints each frame: fine for one title, not for many elements at
  once. Never run it on more than ~3 text blocks at the same time.
- The text is in the HTML and visible without JavaScript; with reduced motion it is a short fade (`--dur-base`, 120ms).

### 5.4 Hover lift (luxury)

Cards lift 6px with a slow glide in and a quicker settle out. Only where a pointer can hover.

**Take:** the `.lift` block from `src/index.css` ("v1.1 hover and scroll-linked motion"), including the two
`@media (hover: hover) and (pointer: fine)` blocks.

**App:** use it on **clickable cards that open something** (trip cards on the trips list, plan cards,
document cards in the wallet grid). Not on rows, not on cards that hold controls (they must not move under
the pointer; use `.tile-hover`, border only), not on touch.

### 5.5 Small moments worth reusing

All in `src/index.css`; each is a `@keyframes` + a class, `from`-only keyframes, reduced-motion fallback
included.

| Class / keyframes | What it does | Where in the app |
|---|---|---|
| `pop-in` | fade + scale .96 → 1, 220ms | dialogs, menus, popovers (origin at the trigger) |
| `swap-in` | rise 6px + 2px blur, 260ms | content that changes in place: day switch, list ↔ map, tab panels (re-mount with a React `key`) |
| `stamp-press` | a stamp pressed onto paper (scale 1.22 → 1, no overshoot) | success: "Saved", "Quote approved", "Passport recognized", booking confirmed |
| `notify-in` | a notification arriving (10px rise, .97 → 1) | toasts, new alert rows |
| `ping-once` | one soft ring around a dot | a new alert dot, once, when it arrives |
| `route-draw` | an SVG route drawing itself | itinerary map route when a day opens; trip progress |
| `photo-place` / `paper-drop` | a photo placed by hand / a paper dropped | empty states, onboarding illustrations only |
| `.enter` / `.enter-rise` | page-load entrance with `--delay` | first screen after login only |

Sheets: copy `src/components/Sheet.tsx` (bottom sheet on phones, scaled-in dialog from md up, exit faster
than enter, focus trap, Escape).

### 5.6 Reduced motion

Keep every reduced-motion block when copying CSS. The rule: no travel, no stagger, no blur, short fades
only; scroll sequences show all steps at once; autoplay stops.

---

## 6. Interface components to port

These were built from Paz's app mockups with static demo data, so they are the app's own screens in
miniature. Port the markup and styles; replace `demo` / `play` data (`src/content/copy.ts`) with real state.

| Component | From | In the app |
|---|---|---|
| Bento grid + tile (`tone`, `wash`, `radius`, `padding`, `interactive`) | `src/components/BentoTile.tsx` | dashboard / trip overview layout |
| Postcard (photo in a 6px mat + corner stamp) | `src/components/BentoTile.tsx` (`Postcard`) | trip covers, place photos |
| Stamp | `src/components/Stamp.tsx` + `@utility stamp` in tokens | statuses, tags, plan badges |
| Route line, curve, step marker, stepper | `src/components/RouteLine.tsx` | wizard stepper, timeline, trip status |
| Button (variants + loading) | `src/components/Button.tsx` | everywhere |
| Input, Checkbox, Select | `src/components/Input.tsx` | forms |
| Sheet | `src/components/Sheet.tsx` | dialogs and bottom sheets |
| Accordion | `src/components/Accordion.tsx` | help, FAQ, settings groups |
| Chip | `src/components/Chip.tsx` | filters, travel style |
| Marks | `src/components/RovaiMark.tsx`, `RovaiLockup.tsx` | header (mark 28–32px + name), auth |
| Itinerary (days, list ↔ map, stop ↔ pin) | `src/components/demos/ItineraryDemo.tsx`, `fragments/Itinerary.tsx`, `fragments/MiniMap.tsx` | Itinerary screen |
| Wallet (documents, open, scan, "recognized" stamp) | `src/components/demos/WalletDemo.tsx`, `fragments/Wallet.tsx` | Wallet screen |
| Swipe deck (drag, flick, buttons, ← →) | `src/components/demos/SwipeDeck.tsx` | AI suggestions |
| Timeline (date strip, tick stops done) | `src/components/demos/TimelineDemo.tsx` | Trip day view |
| Alerts (switches, test alert, check-in row) | `src/components/demos/AlertsDemo.tsx`, `fragments/Alerts.tsx` | Notifications settings + alert list |
| Quote (approve / request changes) | `src/components/demos/QuoteDemo.tsx` | Member quote screen |
| Hold to reveal (masked passport, 1s hold, 3s show) | `src/sections/Trust.tsx` (`HoldToReveal`) | Wallet document detail |
| Shared demo pieces | `src/components/demos/ui.tsx` | helpers for the above |

All controls are real (buttons with `aria-pressed` / `aria-expanded`, switches, keyboard-operable swipe
deck with live announcements, 44px touch targets, visible focus). Keep that when wiring real data.

### 6.1 Email or phone in one field

`src/lib/waitlist.ts` has `detectContactType(value)` → `'email' | 'phone' | null`, phone = 7–15 digits with
optional `+`, spaces, dashes, dots or parentheses, and a normalizer (email lowercased; phone reduced to
`+digits`). Reuse it for sign-in / invite fields that accept either. In the app:
- `type="text"` with `inputMode` left default, `autoComplete="username"` for sign-in fields.
- Store the normalized value and the detected type; dedupe on the normalized value.
- Error copy, consent and success text are in `waitlist` in `src/content/copy.ts`.

---

## 7. Copy and voice

Unchanged from BRAND §10: calm, plain, sentence case, English (v1). One italic accent word per heading in
Fraunces. Codes in mono. The landing's demo trip (Santorini, May 20–27, AA123) is sample data only.

---

## 8. Don't bring to the app

| Piece | Why |
|---|---|
| Hero orbit (`OrbitScene.tsx`, ~120 3D elements, a turning ring) | Marketing showpiece. Too heavy for a screen people use daily. |
| Reviews marquee and the sample reviews | Marketing; the reviews are samples and must never look real. |
| Floating "Join" button, waitlist pop-up, `FloatingJoin.tsx` | Landing conversion only. |
| `BrandSwitch.tsx` popover and the DOM name swap | Review tool. The app's switch is a normal setting (§3). |
| Scroll-linked motion (`.sl-head`, `.sl-tile`, `.sl-out`, `.sl-band`, `.scroll-route`) | App screens aren't long scroll stories; it would fight scrolling lists. |
| Section choreography (`.rv-*` under `useReveal()`) | Built for one-time reading; in the app it would replay on every visit. |
| `.paper-grain` on sections when the body grain is on | Doubles the texture (§4.1). |
| Hero entrance with the phone collage, pinned notes, circular turning stamp | Landing hero only. |
| `VITE_NO_ORBIT`, `SHOW_BRAND_SWITCH`, `SHOW_REVIEWS`, `SHOW_PLANNED_PRICES` flags | Landing flags. |
| The ADDSTRATEGIC footer credit | Landing footer; put it in the app's About screen only if wanted. |
| Landing analytics event names (`waitlist_*`) | The app needs its own events. |
| Gradients anywhere else (buttons, text, icons, logo) | BRAND §3, §6 still forbid them. The only gradients allowed are the page horizon and the tile washes. |

---

## 9. Performance budget

| Rule | Why |
|---|---|
| Animate `transform` and `opacity` (individual `translate` / `scale` / `rotate` properties). `filter: blur` only on short entrances of a few elements. | Compositor-only motion stays smooth while the app loads data. |
| Nothing decorative animates forever on a working screen. | Continuous animation keeps the GPU busy and drains battery. |
| Decorative heavy pieces mount when idle (`requestIdleCallback`) and pause off screen (`IntersectionObserver`). | Pattern from `OrbitScene.tsx`. |
| Text reveal on ≤ 3 blocks at once; washes on a screen's few hero cards. | Each adds paint work. |
| Hover only under `(hover: hover) and (pointer: fine)`. | No sticky hover on phones. |
| Respect `prefers-reduced-motion` and `prefers-reduced-transparency`. | Accessibility (BRAND §12). |
| Measure on a throttled phone profile before shipping a new effect. | The page background, for example, costs nothing on a normal CPU but showed up under heavy throttling. |

Landing reference, December 14, 2026 (Lighthouse, machine not loaded): mobile 91–98, desktop 100;
accessibility, best practices and SEO 100. Text reveal + washes + horizon + orbit together stayed in that
range.

---

## 10. Checklist for the app build

- [ ] `brand/tokens.css` copied; fonts installed; base layer copied.
- [ ] Inline brand script in `index.html`; `data-brand` switch in Profile → Preferences → App brand;
      brand name from a React context, not a DOM swap.
- [ ] Horizon background + one paper grain; `--bg-horizon-*` and `--wash-*` moved into `tokens.css`.
- [ ] `BentoTile` with `wash`; washes on a few hero cards per screen only.
- [ ] `TextReveal` on page titles and leads, first visit only, shorter timings.
- [ ] `.lift` on clickable cards; `.tile-hover` on cards with controls.
- [ ] `pop-in`, `swap-in`, `stamp-press`, `notify-in`, `ping-once`, `route-draw` where §5.5 says.
- [ ] Components from §6 ported with real data; controls stay accessible.
- [ ] Nothing from §8.
- [ ] Reduced motion and reduced transparency checked; Lighthouse mobile on a throttled profile.

---

## 11. BRAND.md updates pending

These v1.1 decisions are live on the landing but BRAND.md doesn't say them yet:
- §3 / §4: "no gradients" now has two exceptions, the page horizon and the tile washes (static, low
  opacity, per brand).
- §11: text reveal with blur (headings word by word); `filter: blur` allowed on short entrances.
- §8: the `wash` option on tiles and where it may be used.
- §9 / §10 (landing): the waitlist accepts email or phone (LANDING_SPEC §4 still says email only).
- `landing/README.md`: section headings now use the text reveal instead of `.sl-head`.
