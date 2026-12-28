# ROVAI — Landing Page Spec (v1)

> **Document 2 of 3.** What the landing page says, how it is laid out and how the waitlist behaves.
> Brand rules: `../brand/BRAND.md` · Values: `../brand/tokens.css`.
> Scope: **front end only.** The waitlist submits through a small adapter that is mocked now and connected to a backend later.

---

## 1. Goal

Rovai’s first public page. It should:
1. explain in seconds what Rovai is, who it is for and why it exists;
2. build trust: who made it, the real team behind it, how documents are handled;
3. turn visitors into **waitlist sign-ups** (the single conversion goal).

**Primary CTA everywhere:** **Join the waitlist.** There is no other competing CTA (no “Download”, no “Sign in” in v1).

**Audience:** U.S.-based travelers who take 2–6 trips a year and are tired of juggling apps, emails and screenshots. That includes professionals, couples, families and people who used to rely on a travel agent.

---

## 2. Stack & structure

- **Stack:** React · TypeScript · Tailwind CSS v4, scaffolded with Vite.
- **Icons:** lucide-react.
- **Libraries:** no UI kit; motion via CSS transitions, or the `motion` package only where needed.
- **Single page** with anchor navigation. Placeholder routes `/terms`, `/privacy` and `/cookies` render simple text pages, using `react-router` or plain anchors.
- **Folders:**

```
landing/src/
  components/   (Button, Input, Stamp, BentoTile, SectionHeader, PhoneFrame, RouteLine, ...)
  sections/     (Nav, Hero, Problem, HowItWorks, Features, TwoWays, Plans, About, Trust, FAQ, FinalCTA, Footer)
  content/      copy.ts  ← ALL text lives here, so Paz’s edits don’t touch components
  lib/          waitlist.ts (adapter), analytics.ts (GA4 stub), links.ts
  assets/       logo, photos (placeholders)
```

- **Configurable flags (in `content/copy.ts`):**
  - `SHOW_PLANNED_PRICES` (default `true`), pending Paz’s decision;
  - `CONTACT_EMAIL`;
  - `SOCIAL_LINKS`.

---

## 3. Page layout (top to bottom)

All sections use the 12-column bento grid from BRAND.md §7. Section spacing: 96–120px desktop, 64–80px mobile.

### 3.1 Nav (sticky, blurred paper background after scroll)
- **Left:** Rovai mark + “Rovai” in Fraunces.
- **Center (desktop):** How it works · Features · Plans · About · FAQ.
- **Right:** primary button **Join the waitlist**, which scrolls to the hero form and focuses the email field.
- **Mobile:** mark + compact “Join” button + menu icon. The menu opens a full-height sheet with the links.

### 3.2 Hero (orbit composition, `.paper-grain`)
*(v1.1, approved by Santiago, December 14, 2026: the left-copy / right-collage layout below is replaced by a centered “orbit” layout. The copy, the form and the fragments stay the same.)*

- **Centered copy:** stamp, H1 on two lines (“Every trip, kept / in one *calm* place.”), sub, inline waitlist form. The proof line sits under the form, and in the lower-left corner from 1280px.
- **Orbit:** the phone with the itinerary screen in the middle; around it, a tilted ring of curved trip cards (flight, passport, boarding pass, boat tour, lunch, insurance, postcards, stamps) turns slowly (one turn every 64s, pauses off screen). Cards behind the phone show their plain back. The ring is added once the page is idle; the phone is there from the first paint.
- **Wide screens (1280px+):** the check-in alert (left) and the Santorini postcard with its stamp (right) are pinned beside the headline, each joined to the ring by a dashed route line; a circular stamp (“Plan · Keep · Follow · Every trip”) with the mark turns slowly at the top right.
- **Mobile:** copy, form, then the phone and ring (the ring runs off both edges).
- **Reduced motion:** the ring stands still; everything enters with a short fade.

The original v1 layout, for reference:

Left column (6–7 cols):
- **Stamp:** `EARLY ACCESS`.
- **H1 (Fraunces, 56–72px):** **Every trip, kept in one calm place.**
- **Sub (18px, ink-2):** “Plan with AI, keep every document and booking organized, and follow your trip day by day. Or let the Rovai team plan and book it for you.”
- **Inline waitlist form:** email input + **Join the waitlist** button. Under it: “No spam. We’ll write when early access opens.”
- **Social proof line:** “Built by travel professionals.” Do not invent numbers or testimonials.

Right column (5–6 cols): **bento collage** of 3–4 tiles:
- a phone frame showing the itinerary screen, built with real components and static data;
- a postcard photo with a stamp (“Santorini · May 20”);
- a small Wallet tile: a passport row with a masked number in mono and “Expires 2031”;
- a small alert tile: “Check-in opens in 24h · AA123”.

On mobile the collage becomes one phone frame + 2 small tiles under the form.

### 3.3 Problem (one short band)
- **H2:** “Five apps, three inboxes and a photo of your passport.”
- Three small tiles with an icon + one line each:
  - “Bookings scattered across emails.”
  - “Plans in notes and screenshots.”
  - “Documents you can’t find at the gate.”
- **Closing line:** “Rovai puts it all in one place.”

### 3.4 How it works — `#how`
Four steps connected by a **dashed route line**: horizontal on desktop, vertical on mobile.
1. **Tell us where:** destination, dates, who’s coming.
2. **Swipe what you love:** keep the activities you like, skip the rest.
3. **Run your itinerary:** Rovai builds a day-by-day plan around distances and opening hours.
4. **Travel with everything in hand:** bookings, documents and reminders, in order.

Each step: a number in a circle, a title and one line. One step can show a mini UI fragment (e.g. the swipe card).

### 3.5 Features — `#features` (main bento grid, 6 tiles, mixed sizes)

| Tile | Size (desktop) | Title | Line |
|---|---|---|---|
| A | 2×2 | **An itinerary that makes sense** | AI orders your days by distance and opening hours. List or map. |
| B | 1×1 | **Swipe to plan** | Keep what you love. Skip the rest. |
| C | 1×2 | **Travel Wallet** | Upload or scan a passport, visa or boarding pass. Rovai recognizes it and files it for you. |
| D | 2×1 | **Your trip, hour by hour** | A clear timeline for every day of the trip. |
| E | 1×1 | **Alerts that matter** | Check-in reminders, weather and official travel advisories. |
| F | 2×1 | **A real travel team** | Members get trips planned, quoted and booked by Rovai advisors. |

Each tile holds a small, real UI fragment (not a screenshot): a timeline snippet, a wallet row, an advisory stamp.

### 3.6 Two ways to travel (self-service vs. with Rovai)
Two side-by-side tiles:
- **Plan it yourself (Free):** wizard, swipe, AI itinerary, wallet, timeline, alerts; book on partner sites with links already filled in.
- **Let Rovai handle it (Member):** our team plans, quotes and books, and you approve or request changes in the app. (Paz, December 2026: no “Everything in Free” line on this tile.)

### 3.7 Plans — `#plans`
Three cards: **Free** · **Member** · **Premium**.
- **With `SHOW_PLANNED_PRICES = true`:** show US$0 / US$59.99 per month / US$199.99 per month, with a stamp `PLANNED PRICING` and a note: “Memberships open after early access. Join the waitlist to be first.”
- **With `false`:** show the plan features without prices and a “Coming soon” stamp.
- Member is the highlighted card (`olive-700` background, white text).
- Every card’s button: **Join the waitlist**. Nothing can be purchased on the landing.

**Plan content:**
- **Free:** trip wizard & swipe · AI itinerary + map · Travel Wallet · timeline & alerts · book on partner sites.
- **Member:** everything in Free · Rovai team plans & quotes · approve or request changes · team books your trip.
- **Premium:** everything in Member · dedicated travel agent · available 365 days · priority handling.

### 3.8 About — `#about` (who created it, and why)
- **Layout:** 2-column bento. Left: Paz’s photo in a postcard frame (placeholder until provided). Right: text.
- **Eyebrow stamp:** `WHO WE ARE`.
- **H2:** “Made by someone who has planned trips for a living.”
- **Body (placeholder until Paz sends her story):** “Rovai was founded by María Paz after years in the travel industry. She saw the same problem again and again: great trips, scattered across too many places. Rovai is the tool she wanted for her own clients: organized, calm and backed by real people.”
- **Small line:** “Designed and built with ADDSTRATEGIC.” Optional, Paz to decide.

### 3.9 Why Rovai (trust strip, 3 tiles)
- **One place:** “Plans, bookings and documents together.”
- **Real people:** “A travel team behind every member trip.”
- **Private by design:** “Your documents are stored encrypted and only you (and your advisor, if you’re a member) can see them.”

Don’t claim certifications, partners or user counts that don’t exist yet.

### 3.10 FAQ — `#faq` (accordion, 6 items)
1. **When can I use Rovai?** “We’re opening early access in stages. Join the waitlist and we’ll email you when it’s your turn.”
2. **Is there a free plan?** “Yes. You can plan trips, use the Travel Wallet and get alerts for free.”
3. **What does a membership add?** “Our team plans, quotes and books your trip. You approve everything in the app. Premium adds a dedicated agent, available 365 days.”
4. **Do I book flights and hotels inside Rovai?** “On the free plan, Rovai sends you to trusted partner sites with your trip details already filled in. Members have bookings handled by our team.”
5. **How are my documents protected?** “Documents are stored encrypted and are only visible to you and, for members, your advisor.”
6. **Where is Rovai available?** “Rovai launches in English for travelers based in the United States.”

Answers are drafts; Paz must confirm all of them.

### 3.11 Final CTA band
- **Layout:** full-width `olive-700` tile, `rounded-xl`, white text, dashed route line motif.
- **H2:** “Your next trip, perfectly mapped.”
- **Content:** the inline waitlist form again, white input on olive.

### 3.12 Footer
- Rovai mark + tagline.
- Links: How it works · Features · Plans · About · FAQ · Terms · Privacy · Cookies.
- Contact email (`CONTACT_EMAIL`) · social icons (`SOCIAL_LINKS`) · “© 2026 Rovai. All rights reserved.”

---

## 4. Waitlist form (front end)

**Fields:**
- **Email:** required, validated.
- **First name:** optional.
- **How do you usually travel?** optional select: Solo · As a couple · With family · With friends · For work.
- **Consent checkbox:** “Email me about early access.” Required.

The hero and final-CTA versions show **email only**. After the email is submitted, a small sheet or inline step asks for the optional fields (“Tell us a bit more — optional”) with a **Skip** button.

**States:**

| State | UI |
|---|---|
| Idle | Input + button |
| Invalid | Red helper text: “Enter a valid email.” |
| Loading | Button shows a spinner and “Joining…”; input disabled |
| Success | The form is replaced by a tile: ✓ “You’re on the list.” + “We’ll email you at {email} when early access opens.” |
| Already joined | “You’re already on the list — we’ll be in touch.” |
| Error | “Something went wrong. Try again in a moment.” + Retry |

**Adapter (`src/lib/waitlist.ts`):**
```ts
export type WaitlistEntry = { email: string; firstName?: string; travelStyle?: string; consent: boolean; source: 'hero' | 'final' | 'nav' | 'plans' };
export type WaitlistResult = { ok: true } | { ok: false; reason: 'duplicate' | 'invalid' | 'network' };
export async function submitWaitlist(entry: WaitlistEntry): Promise<WaitlistResult>
```
- **Now:** a mock (600–900ms delay) that stores entries in `localStorage` and returns `duplicate` if the email already exists.
- **Later:** the same function calls the real backend (e.g. Supabase) and emails Paz. **Components must only use this function.**

**Analytics stub (`src/lib/analytics.ts`):** `track(event, props)`, logging to the console in dev.
- Events: `waitlist_view_form`, `waitlist_submit`, `waitlist_success`, `waitlist_error`, `cta_click {location}`, `faq_open {question}`.
- GA4 gets wired in later.

---

## 5. SEO & meta

- **Title:** “Rovai — Your journey, perfectly mapped”
- **Description:** “Plan trips with AI, keep every booking and document in one place, and follow your trip day by day. Join the Rovai waitlist.”
- **Open Graph and Twitter:** image 1200×630 (olive mark on paper + headline) and favicon from the mark.
- **Markup:** one `h1`, semantic sections, `lang="en"`.
- **Performance:** Lighthouse ≥ 90 on all four categories, images in WebP/AVIF with explicit sizes, fonts self-hosted with `font-display: swap`.

---

## 6. Responsive & quality checklist

- [ ] Looks intentional at 360, 390, 768, 1024, 1280, 1440. No horizontal scroll.
- [ ] Bento tiles reflow logically on mobile (one column, the important tile first).
- [ ] Every interactive element ≥ 44px on touch, with a visible focus ring.
- [ ] All copy comes from `content/copy.ts`.
- [ ] No invented testimonials, logos, user counts or ratings.
- [ ] Waitlist: all six states reachable.
- [ ] `prefers-reduced-motion` respected.
- [ ] Brand tokens only, no stray hex values. Clay appears at most once per section.
- [ ] Legal pages exist as placeholders, marked “Draft — pending legal review”.

---

## 7. Deliverable for review

- A running local build (`npm run dev`) and a preview deploy link.
- A short `README.md` explaining:
  - how to run the project;
  - where the copy lives;
  - how to flip `SHOW_PLANNED_PRICES`;
  - how to connect the waitlist adapter to a real backend later.
