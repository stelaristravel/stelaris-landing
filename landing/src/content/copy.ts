/**
 * ALL landing copy lives here (LANDING_SPEC §2), so Paz's edits never touch components.
 * Text is the spec's draft copy; anything marked PLACEHOLDER waits on Paz (BRAND.md §13).
 * Voice: calm, warm, precise, brief. No exclamation marks, no emoji (BRAND.md §10).
 */

// ---------------------------------------------------------------------------
// Flags (LANDING_SPEC §2)
// ---------------------------------------------------------------------------

/** Show planned prices on the Plans section. Pending Paz's decision (BRAND §13.8). */
export const SHOW_PLANNED_PRICES = true

/** PLACEHOLDER: Paz to confirm the contact address (BRAND §13.7). `.example` is a reserved, undeliverable domain. */
export const CONTACT_EMAIL = 'hello@rovai.example'

/** PLACEHOLDER: Paz to send handles (BRAND §13.7). Empty href = hidden in the footer. */
export const SOCIAL_LINKS: ReadonlyArray<{ label: 'Instagram' | 'Facebook' | 'LinkedIn'; href: string }> = [
  { label: 'Instagram', href: '' },
  { label: 'Facebook', href: '' },
  { label: 'LinkedIn', href: '' },
]

/** Optional line in About (LANDING_SPEC §3.8); Paz to decide. */
export const SHOW_BUILT_WITH = true

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------

export const brand = {
  name: 'Rovai',
  tagline: 'Your journey, perfectly mapped.',
  logoAlt: 'Rovai — Your journey, perfectly mapped',
} as const

export const a11y = {
  skipToContent: 'Skip to content',
} as const

export const cta = {
  primary: 'Join the waitlist',
  primaryShort: 'Join',
} as const

export const nav = {
  links: [
    { label: 'How it works', href: '#how' },
    { label: 'Features', href: '#features' },
    { label: 'Plans', href: '#plans' },
    { label: 'About', href: '#about' },
    { label: 'FAQ', href: '#faq' },
  ],
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  home: 'Rovai home',
} as const

// ---------------------------------------------------------------------------
// Waitlist form (LANDING_SPEC §4)
// ---------------------------------------------------------------------------

export const waitlist = {
  emailLabel: 'Email address',
  emailPlaceholder: 'you@example.com',
  submit: 'Join the waitlist',
  submitting: 'Joining…',
  note: 'No spam. We’ll write when early access opens.',
  invalid: 'Enter a valid email.',
  successTitle: 'You’re on the list.',
  successBody: (email: string) => `We’ll email you at ${email} when early access opens.`,
  duplicate: 'You’re already on the list — we’ll be in touch.',
  error: 'Something went wrong. Try again in a moment.',
  retry: 'Retry',
  more: {
    title: 'Tell us a bit more — optional',
    firstNameLabel: 'First name',
    travelStyleLabel: 'How do you usually travel?',
    travelStylePlaceholder: 'Choose one',
    travelStyles: ['Solo', 'As a couple', 'With family', 'With friends', 'For work'],
    consentLabel: 'Email me about early access.',
    consentRequired: 'Check this box so we can email you.',
    // Drafted (Phase 6 polish): echoes the email so a typo can be caught before it is sent.
    joiningAs: 'Joining as',
    changeEmail: 'Change email',
    save: 'Save',
    skip: 'Skip',
  },
} as const

// ---------------------------------------------------------------------------
// Sections (LANDING_SPEC §3, in page order)
// ---------------------------------------------------------------------------

export const hero = {
  stamp: 'Early access',
  title: 'Every trip, kept in one calm place.',
  sub: 'Plan with AI, keep every document and booking organized, and follow your trip day by day. Or let the Rovai team plan and book it for you.',
  proof: 'Built by travel professionals.',
  // Collage fragments (static demo data, based on Paz's mockups)
  postcard: {
    stamp: 'Santorini · May 20',
    alt: 'Whitewashed houses of Oia lit up above the sea at dusk, Santorini',
  },
  wallet: {
    label: 'Passport',
    number: '•••• 4821',
    expires: 'Expires 2031',
  },
  alert: {
    title: 'Check-in opens in 24h',
    code: 'AA123',
  },
} as const

export const problem = {
  title: 'Five apps, three inboxes and a photo of your passport.',
  items: [
    'Bookings scattered across emails.',
    'Plans in notes and screenshots.',
    'Documents you can’t find at the gate.',
  ],
  closing: 'Rovai puts it all in one place.',
} as const

export const howItWorks = {
  id: 'how',
  title: 'How it works',
  steps: [
    { title: 'Tell us where', body: 'Destination, dates, who’s coming.' },
    { title: 'Swipe what you love', body: 'Keep the activities you like, skip the rest.' },
    { title: 'Run your itinerary', body: 'Rovai builds a day-by-day plan around distances and opening hours.' },
    { title: 'Travel with everything in hand', body: 'Bookings, documents and reminders, in order.' },
  ],
} as const

export const features = {
  id: 'features',
  title: 'Everything for the trip, in one place',
  tiles: {
    itinerary: { title: 'An itinerary that makes sense', body: 'AI orders your days by distance and opening hours. List or map.' },
    swipe: { title: 'Swipe to plan', body: 'Keep what you love. Skip the rest.' },
    wallet: { title: 'Travel Wallet', body: 'Upload or scan a passport, visa or boarding pass. Rovai recognizes it and files it for you.' },
    timeline: { title: 'Your trip, hour by hour', body: 'A clear timeline for every day of the trip.' },
    alerts: { title: 'Alerts that matter', body: 'Check-in reminders, weather and official travel advisories.' },
    team: { title: 'A real travel team', body: 'Members get trips planned, quoted and booked by Rovai advisors.' },
  },
} as const

export const twoWays = {
  title: 'Two ways to travel',
  or: 'or',
  self: {
    plan: 'Free',
    title: 'Plan it yourself',
    items: [
      'Trip wizard and swipe',
      'AI itinerary',
      'Travel Wallet',
      'Timeline and alerts',
      'Book on partner sites with links already filled in',
    ],
  },
  withRovai: {
    plan: 'Member',
    title: 'Let Rovai handle it',
    items: [
      'Everything in Free',
      'Our team plans, quotes and books',
      'You approve or request changes in the app',
    ],
  },
} as const

export const plans = {
  id: 'plans',
  title: 'Plans',
  stampPlanned: 'Planned pricing',
  stampSoon: 'Coming soon',
  note: 'Memberships open after early access. Join the waitlist to be first.',
  perMonth: 'per month',
  cards: [
    {
      key: 'free',
      name: 'Free',
      price: 'US$0',
      highlighted: false,
      items: ['Trip wizard & swipe', 'AI itinerary + map', 'Travel Wallet', 'Timeline & alerts', 'Book on partner sites'],
    },
    {
      key: 'member',
      name: 'Member',
      price: 'US$59.99',
      highlighted: true,
      items: ['Everything in Free', 'Rovai team plans & quotes', 'Approve or request changes', 'Team books your trip'],
    },
    {
      key: 'premium',
      name: 'Premium',
      price: 'US$199.99',
      highlighted: false,
      items: ['Everything in Member', 'Dedicated travel agent', 'Available every weekday (Mon–Fri)', 'Priority handling'],
    },
  ],
} as const

export const about = {
  id: 'about',
  stamp: 'Who we are',
  title: 'Made by someone who has planned trips for a living.',
  // PLACEHOLDER until Paz sends her story (BRAND §13.5).
  body: 'Rovai was founded by María Paz after years in the travel industry. She saw the same problem again and again: great trips, scattered across too many places. Rovai is the tool she wanted for her own clients: organized, calm and backed by real people.',
  builtWith: 'Designed and built with ADDSTRATEGIC.',
  // PLACEHOLDER until Paz sends a photo (BRAND §13.5).
  photoAlt: 'Portrait of María Paz, founder of Rovai',
  photoPending: 'Photo coming soon',
} as const

export const trust = {
  title: 'Why Rovai',
  items: [
    { title: 'One place', body: 'Plans, bookings and documents together.' },
    { title: 'Real people', body: 'A travel team behind every member trip.' },
    {
      title: 'Private by design',
      body: 'Your documents are stored encrypted and only you (and your advisor, if you’re a member) can see them.',
    },
  ],
} as const

/** Answers are drafts; Paz must confirm all of them (LANDING_SPEC §3.10). */
export const faq = {
  id: 'faq',
  title: 'Questions',
  contactLead: 'Something else on your mind? Write to us at',
  items: [
    {
      q: 'When can I use Rovai?',
      a: 'We’re opening early access in stages. Join the waitlist and we’ll email you when it’s your turn.',
    },
    { q: 'Is there a free plan?', a: 'Yes. You can plan trips, use the Travel Wallet and get alerts for free.' },
    {
      q: 'What does a membership add?',
      a: 'Our team plans, quotes and books your trip. You approve everything in the app. Premium adds a dedicated agent on weekdays.',
    },
    {
      q: 'Do I book flights and hotels inside Rovai?',
      a: 'On the free plan, Rovai sends you to trusted partner sites with your trip details already filled in. Members have bookings handled by our team.',
    },
    {
      q: 'How are my documents protected?',
      a: 'Documents are stored encrypted and are only visible to you and, for members, your advisor.',
    },
    { q: 'Where is Rovai available?', a: 'Rovai launches in English for travelers based in the United States.' },
  ],
} as const

export const finalCta = {
  title: 'Your next trip, perfectly mapped.',
} as const

export const footer = {
  links: [
    { label: 'How it works', href: '/#how' },
    { label: 'Features', href: '/#features' },
    { label: 'Plans', href: '/#plans' },
    { label: 'About', href: '/#about' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Terms', href: '/terms' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Cookies', href: '/cookies' },
  ],
  // PLACEHOLDER: legal name pending (BRAND §13.7).
  copyright: '© 2026 Rovai. All rights reserved.',
  contactLabel: 'Contact',
  navLabel: 'Footer',
  socialLabel: (name: string) => `Rovai on ${name}`,
} as const

export const legal = {
  // PLACEHOLDER: all three pages are drafts until legal counsel writes them (BRAND §13).
  draftNotice: 'Draft — pending legal review',
  back: 'Back to Rovai',
  intro:
    'This page is a placeholder. The final text will be written and reviewed by legal counsel before Rovai opens early access.',
  coversTitle: 'What this page will cover',
  contactLead: 'Questions in the meantime? Write to us at',
  pages: {
    terms: {
      title: 'Terms of use',
      covers: [
        'Who runs Rovai',
        'Using Rovai and your account',
        'Memberships and payments',
        'Bookings made on partner sites',
        'Limits of liability',
        'Changes to these terms',
      ],
    },
    privacy: {
      title: 'Privacy policy',
      covers: [
        'What we collect, including waitlist sign-ups',
        'How we use it',
        'How travel documents are stored and who can see them',
        'Who we share data with',
        'How long we keep it',
        'Your choices and rights',
      ],
    },
    cookies: {
      title: 'Cookie policy',
      covers: ['What cookies are', 'The cookies and analytics we use', 'How to manage or turn them off'],
    },
  },
} as const

export type LegalPageKey = keyof typeof legal.pages

// ---------------------------------------------------------------------------
// Static demo data for the UI fragments inside tiles (LANDING_SPEC §3.2, §3.5).
// Based on the structure of Paz's mockups; trip details are illustrative.
// PLACEHOLDER: swap for Paz's real (anonymized) demo trip (BRAND §13.10).
// ---------------------------------------------------------------------------

export const demo = {
  trip: { place: 'Santorini, Greece', dates: 'May 20 – 27, 2027' },
  phoneLabel: 'Rovai itinerary screen for a Santorini trip, May 20 to 27',
  itinerary: {
    title: 'Your itinerary',
    tabs: ['Itinerary', 'Map'],
    days: [
      {
        day: 'Day 1',
        date: 'May 20',
        items: [
          { time: '10:45 AM', title: 'Arrive in Santorini', meta: 'AA123', icon: 'plane' },
          { time: '7:30 PM', title: 'Sunset in Oia', meta: 'Castle viewpoint', icon: 'sunset' },
        ],
      },
      {
        day: 'Day 2',
        date: 'May 21',
        items: [
          { time: '10:00 AM', title: 'Sailing boat tour', meta: 'Caldera · 5 h', icon: 'sail' },
          { time: '3:00 PM', title: 'Lunch in Ammoudi Bay', meta: 'Table for 2', icon: 'food' },
        ],
      },
      {
        day: 'Day 3',
        date: 'May 22',
        items: [{ time: '5:00 PM', title: 'Wine tasting', meta: 'Pyrgos', icon: 'wine' }],
      },
      {
        day: 'Day 4',
        date: 'May 23',
        items: [{ time: '9:30 AM', title: 'Red Beach and Akrotiri', meta: 'Guided visit', icon: 'pin' }],
      },
    ],
    mapLabel: 'Map of day 2 with four stops joined by a route',
    mapStamp: 'Day 2 · 4 stops',
  },
  timeline: {
    days: ['May 20', 'May 21', 'May 22', 'May 23', 'May 24'],
    items: [
      { time: '10:45 AM', title: 'Arrive in Santorini', meta: 'AA123 · JTR' },
      { time: '12:00 PM', title: 'Private transfer', meta: 'To your hotel' },
      { time: '3:00 PM', title: 'Hotel check-in', meta: 'Oia' },
      { time: '8:00 PM', title: 'Dinner reservation', meta: 'Table for 2' },
    ],
  },
  wallet: {
    docs: [
      { kind: 'passport', title: 'Passport', code: '•••• 4821', meta: 'Expires 2031' },
      { kind: 'boarding', title: 'Boarding pass', code: 'AA123', meta: 'May 20 · Seat 14A' },
      { kind: 'id', title: 'Global Entry', code: '•••• 7790', meta: 'Known traveler number' },
      { kind: 'insurance', title: 'Travel insurance', code: '•••• 3318', meta: 'Active through May 27' },
    ],
    scan: 'Scan document',
    recognized: 'Passport recognized',
  },
  swipe: {
    title: 'Sailing boat tour',
    meta: 'Santorini caldera · 5 hours',
    tag: 'Outdoors',
    skip: 'Skip',
    keep: 'Keep',
    count: '3 of 12',
    alt: 'A white sailboat on open blue water',
  },
  alerts: {
    checkin: { title: 'Check-in opens in 24h', meta: 'AA123 · JFK → JTR' },
    advisory: { stamp: 'Level 1', title: 'Greece', meta: 'Exercise normal precautions' },
  },
  team: {
    advisor: 'María P.',
    initials: 'MP',
    role: 'Rovai advisor',
    message: 'Your quote for Santorini is ready.',
    quote: { title: '7 nights · Oia hotel, transfers, sailing tour', price: '$4,180', per: 'for 2' },
    status: 'Quote ready',
    approve: 'Approve',
    changes: 'Request changes',
  },
} as const
