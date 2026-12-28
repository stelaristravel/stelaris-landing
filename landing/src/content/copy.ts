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

/** Contact address confirmed December 2026 (BRAND §13.7). Used in the FAQ, footer and legal pages. */
export const CONTACT_EMAIL = 'stelaris.travel@gmail.com'

/** PLACEHOLDER: Paz to send handles (BRAND §13.7). Empty href = hidden in the footer. */
export const SOCIAL_LINKS: ReadonlyArray<{ label: 'Instagram' | 'Facebook' | 'LinkedIn'; href: string }> = [
  { label: 'Instagram', href: '' },
  { label: 'Facebook', href: '' },
  { label: 'LinkedIn', href: '' },
]

/** Optional line in About (LANDING_SPEC §3.8); Paz to decide. */
export const SHOW_BUILT_WITH = true

/**
 * Brand preview switch in the nav (settings button, top right): flips the whole page between the
 * two proposals, Rovai and Stelaris, for review (BRAND.md §15). Review tool only: set to false
 * before launch.
 */
export const SHOW_BRAND_SWITCH = true

// ---------------------------------------------------------------------------
// Shared
// ---------------------------------------------------------------------------

export const brand = {
  name: 'Stelaris',
  tagline: 'Your journey, perfectly mapped.',
  logoAlt: 'Stelaris — Your journey, perfectly mapped',
} as const

export const a11y = {
  skipToContent: 'Skip to content',
} as const

export const cta = {
  primary: 'Join the waitlist',
  primaryShort: 'Join',
} as const

export const brandSwitch = {
  open: 'Display settings',
  title: 'Brand proposal',
  lead: 'Preview the page in either proposal. This only changes what you see in this browser.',
  options: { rovai: 'Rovai', stelaris: 'Stelaris' },
  rovaiNote: 'Olive and paper',
  stelarisNote: 'Navy and mist',
} as const

/** Floating Join button and its pop-up form (v1.1, BRAND §11). Drafted copy. */
export const floatingCta = {
  tag: 'Early access',
  label: 'Join the waitlist',
  popupTitle: 'Join the waitlist',
  popupLead: 'We’re opening early access in stages. Leave your email and we’ll write when it’s your turn.',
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
  home: 'Stelaris home',
} as const

// ---------------------------------------------------------------------------
// Waitlist form (LANDING_SPEC §4)
// ---------------------------------------------------------------------------

export const waitlist = {
  emailLabel: 'Email or phone number',
  emailPlaceholder: 'Email or phone number',
  submit: 'Join the waitlist',
  submitting: 'Joining…',
  note: 'No spam. We’ll reach out when early access opens.',
  invalid: 'Enter a valid email or phone number.',
  successTitle: 'You’re on the list.',
  successBody: (contact: string, isPhone = false) =>
    isPhone
      ? `We’ll text you at ${contact} when early access opens.`
      : `We’ll email you at ${contact} when early access opens.`,
  duplicate: 'You’re already on the list — we’ll be in touch.',
  error: 'Something went wrong. Try again in a moment.',
  retry: 'Retry',
  more: {
    title: 'Tell us a bit more — optional',
    firstNameLabel: 'First name',
    travelStyleLabel: 'How do you usually travel?',
    travelStylePlaceholder: 'Choose one',
    travelStyles: ['Solo', 'As a couple', 'With family', 'With friends', 'For work'],
    consentLabel: 'Notify me about early access.',
    consentRequired: 'Check this box so we can reach out.',
    // Drafted (Phase 6 polish): echoes the contact so a typo can be caught before it is sent.
    joiningAs: 'Joining as',
    changeEmail: 'Change contact',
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
  sub: 'Plan with AI, keep every document and booking organized, and follow your trip day by day. Or let the Stelaris team plan and book it for you.',
  proof: 'Built by travel professionals.',
  /** Hero orbit (v1.1): the phone with the ring of trip cards around it. */
  orbitLabel:
    'The Stelaris itinerary on a phone, circled by trip cards: a flight, a passport, a boarding pass, a boat tour, bookings and postcards',
  /** Circular stamp that turns slowly beside the headline. */
  badge: 'Plan · Keep · Follow · Every trip ·',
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
  closing: 'Stelaris puts it all in one place.',
} as const

export const howItWorks = {
  id: 'how',
  title: 'How it works',
  steps: [
    { title: 'Tell us where', body: 'Destination, dates, who’s coming.' },
    { title: 'Swipe what you love', body: 'Keep the activities you like, skip the rest.' },
    { title: 'Run your itinerary', body: 'Stelaris builds a day-by-day plan around distances and opening hours.' },
    { title: 'Travel with everything in hand', body: 'Bookings, documents and reminders, in order.' },
  ],
} as const

export const features = {
  id: 'features',
  title: 'Everything for the trip, in one place',
  tiles: {
    itinerary: {
      title: 'An itinerary that makes sense',
      body: 'AI orders your days by distance and opening hours. List or map.',
    },
    swipe: { title: 'Swipe to plan', body: 'Keep what you love. Skip the rest.' },
    wallet: {
      title: 'Travel Wallet',
      body: 'Upload or scan a passport, visa or boarding pass. Stelaris recognizes it and files it for you.',
    },
    timeline: { title: 'Your trip, hour by hour', body: 'A clear timeline for every day of the trip.' },
    alerts: { title: 'Alerts that matter', body: 'Check-in reminders, weather and official travel advisories.' },
    team: { title: 'A real travel team', body: 'Members get trips planned, quoted and booked by Stelaris advisors.' },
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
    title: 'Let Stelaris handle it',
    items: ['Our team plans, quotes and books', 'You approve or request changes in the app'],
  },
} as const

/**
 * Reviews (v1.1). SAMPLE CONTENT ONLY. Stelaris has no travelers yet, so these reviews were written to
 * show the layout; they are not from real people. While `sample` is true each card carries a
 * visible "Sample" tag and the section says so. Before launch, replace them with real reviews
 * (with each person's written permission) and set `sample: false` on those, or set SHOW_REVIEWS to
 * false. Never remove the tag from a review nobody actually wrote: invented testimonials mislead
 * visitors and break advertising rules (LANDING_SPEC: no invented testimonials).
 */
export const SHOW_REVIEWS = true

export const reviews = {
  title: 'Notes from the road',
  lead: 'What a trip feels like when every booking, document and plan lives in one place.',
  sampleNote: 'Sample reviews, written to show this section. Reviews from early travelers will replace them.',
  sampleTag: 'Sample',
  regionLabel: 'Traveler reviews, scrolling',
  pause: 'Pause reviews',
  play: 'Play reviews',
  items: [
    {
      name: 'Laura M.',
      trip: 'Lisbon & Porto',
      plan: 'Free',
      quote:
        'I used to keep a folder of screenshots for every trip. This time the flights, the hotel and the train to Porto were in one place, in order.',
      sample: true,
    },
    {
      name: 'Daniel & Ana',
      trip: 'Santorini',
      plan: 'Member',
      quote:
        'We asked for a quieter hotel in Oia and the new quote came back the same afternoon. We approved it from the airport.',
      sample: true,
    },
    {
      name: 'Sofía R.',
      trip: 'Kyoto',
      plan: 'Free',
      quote: 'The map view sorted my temple list by distance. I didn’t cross the city twice in one day, not once.',
      sample: true,
    },
    {
      name: 'James T.',
      trip: 'Cartagena',
      plan: 'Member',
      quote:
        'Our flight moved two hours and the transfer had already been changed when we landed. I only knew because of the alert.',
      sample: true,
    },
    {
      name: 'Valentina P.',
      trip: 'Amalfi Coast',
      plan: 'Free',
      quote:
        'Swiping through activities with my sister was the best part of planning. We kept nine and skipped the rest.',
      sample: true,
    },
    {
      name: 'Martín G.',
      trip: 'Patagonia',
      plan: 'Member',
      quote:
        'A weather alert came the night before the glacier hike. The team moved it a day and nothing else in the trip broke.',
      sample: true,
    },
    {
      name: 'Priya K.',
      trip: 'Marrakech',
      plan: 'Free',
      quote:
        'Passport, visa and the riad booking were right there at check-in. No digging through three email inboxes.',
      sample: true,
    },
    {
      name: 'Camille D.',
      trip: 'Mexico City',
      plan: 'Member',
      quote:
        'I gave them my dates and a budget. The plan felt like it was made by someone who knows the city, because it was.',
      sample: true,
    },
  ],
} as const

export const plans = {
  id: 'plans',
  title: 'Plans',
  stampPlanned: 'Planned pricing',
  stampSoon: 'Coming soon',
  note: 'Memberships open after early access. Join the waitlist to be first.',
  perMonth: 'per month',
  subscribeCta: { free: 'Start free', member: 'Choose Member', premium: 'Choose Premium' },
  cards: [
    {
      key: 'free',
      name: 'Free',
      price: 'US$0',
      highlighted: false,
      items: [
        'Trip wizard & swipe',
        'AI itinerary + map',
        'Travel Wallet',
        'Timeline & alerts',
        'Book on partner sites',
      ],
    },
    {
      key: 'member',
      name: 'Member',
      price: 'US$59.99',
      highlighted: true,
      items: ['Everything in Free', 'Stelaris team plans & quotes', 'Approve or request changes', 'Team books your trip'],
    },
    {
      key: 'premium',
      name: 'Premium',
      price: 'US$199.99',
      highlighted: false,
      items: [
        'Everything in Member',
        'Dedicated travel agent',
        'Available 365 days',
        'Priority handling',
      ],
    },
  ],
} as const

export const about = {
  id: 'about',
  stamp: 'Who we are',
  title: 'Made by someone who has planned trips for a living.',
  // PLACEHOLDER until Paz sends her story (BRAND §13.5).
  body: 'Stelaris was founded by María Paz after years in the travel industry. She saw the same problem again and again: great trips, scattered across too many places. Stelaris is the tool she wanted for her own clients: organized, calm and backed by real people.',
  builtWith: 'Designed and built with ADDSTRATEGIC.',
  // PLACEHOLDER until Paz sends a photo (BRAND §13.5).
  photoAlt: 'Portrait of María Paz, founder of Stelaris',
  photoPending: 'Photo coming soon',
} as const

export const trust = {
  title: 'Why Stelaris',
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
      q: 'When can I use Stelaris?',
      a: 'We’re opening early access in stages. Join the waitlist and we’ll email you when it’s your turn.',
    },
    { q: 'Is there a free plan?', a: 'Yes. You can plan trips, use the Travel Wallet and get alerts for free.' },
    {
      q: 'What does a membership add?',
      a: 'Our team plans, quotes and books your trip. You approve everything in the app. Premium adds a dedicated agent, available 365 days.',
    },
    {
      q: 'Do I book flights and hotels inside Stelaris?',
      a: 'On the free plan, Stelaris sends you to trusted partner sites with your trip details already filled in. Members have bookings handled by our team.',
    },
    {
      q: 'How are my documents protected?',
      a: 'Documents are stored encrypted and are only visible to you and, for members, your advisor.',
    },
    { q: 'Where is Stelaris available?', a: 'Stelaris launches in English for travelers based in the United States.' },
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
  copyright: '© 2026 Stelaris. All rights reserved.',
  creditLead: 'Developed in collaboration with',
  creditName: 'ADDSTRATEGIC',
  creditHref: 'https://www.addstrategic.com/',
  contactLabel: 'Contact',
  navLabel: 'Footer',
  socialLabel: (name: string) => `Stelaris on ${name}`,
} as const

export type LegalSection = { title: string; paras: readonly string[]; items?: readonly string[] }

/**
 * Legal pages (/terms, /privacy, /cookies). Layout modeled on Stripe's legal center (sidebar of
 * documents, last-updated line, summary box, numbered sections); the wording is Stelaris's own.
 * PLACEHOLDER: plain-language working drafts based only on what the landing does today and what the
 * spec says the app will do. Legal counsel writes the final text (BRAND §13); nothing here is in effect.
 */
export const legal = {
  draftNotice: 'Draft — pending legal review',
  back: 'Back to Stelaris',
  navLabel: 'Legal',
  onThisPage: 'On this page',
  lastUpdatedLabel: 'Last updated:',
  lastUpdated: 'Draft, not yet in effect',
  summaryTitle: 'In short',
  draftNote:
    'This is a working draft in plain language. It is not in effect yet and will be reviewed by legal counsel before Stelaris opens early access.',
  contactTitle: 'Contact',
  contactLead: 'Questions about this page? Write to us at',
  pages: {
    terms: {
      title: 'Terms of use',
      summary: [
        'These terms will apply when you use Stelaris: this website, the waitlist and the app once it opens.',
        'Joining the waitlist is free and does not commit you to anything.',
        'Bookings on partner sites follow the partner’s terms; bookings our team makes for members happen only after you approve the quote.',
      ],
      sections: [
        {
          title: 'About these terms',
          paras: [
            'These terms explain the rules for using Stelaris and what you can expect from us. By using the website, joining the waitlist or using the app, you agree to them.',
          ],
        },
        {
          title: 'Who can use Stelaris',
          paras: [
            'At launch, Stelaris is for adults (18 or older) based in the United States. Please give us accurate information and keep it up to date.',
          ],
        },
        {
          title: 'Early access and the waitlist',
          paras: ['We are opening Stelaris in stages. Joining the waitlist means we will email you about early access.'],
          items: [
            'It does not guarantee access, a place in line or a date.',
            'We may change, pause or end early access.',
            'You can leave the waitlist at any time from any of our emails.',
          ],
        },
        {
          title: 'Your account',
          paras: [
            'When accounts open, keep your sign-in details private and tell us right away if you think someone else has used your account. You are responsible for what happens in your account.',
          ],
        },
        {
          title: 'Plans and payments',
          paras: [
            'Nothing can be bought on this website. When memberships open, the price, billing period, renewal and how to cancel will be shown before you pay.',
          ],
          items: [
            'Free: plan and organize your trips yourself.',
            'Member and Premium: monthly memberships with help from the Stelaris team.',
            'Refund and cancellation rules will be set out here before memberships open.',
          ],
        },
        {
          title: 'Trip planning and bookings',
          paras: [
            'Itineraries suggested by Stelaris, including AI suggestions, are a starting point. Check opening hours, distances, entry rules and prices before you rely on them.',
            'On the free plan you book on partner sites, under the partner’s own terms. For members, the Stelaris team prepares a quote and books only after you approve it; the terms of the airline, hotel or other supplier still apply to that booking.',
          ],
        },
        {
          title: 'Travel documents and advisories',
          paras: [
            'You are responsible for having valid passports, visas and other documents for your trip. Travel advisories in Stelaris come from official sources and are for information only; they may not reflect the latest changes.',
          ],
        },
        {
          title: 'Using Stelaris fairly',
          paras: ['Please do not:'],
          items: [
            'use Stelaris for anything unlawful or harmful;',
            'upload documents that are not yours without the owner’s permission;',
            'try to break, overload or copy the service, or collect data from it automatically.',
          ],
        },
        {
          title: 'Your content',
          paras: [
            'What you add to Stelaris (trip details, notes, documents) stays yours. You allow us to store and use it only to run the service for you, as described in our privacy policy.',
          ],
        },
        {
          title: 'Our service',
          paras: [
            'The Stelaris name, logo, design and software belong to us. If you send us ideas or feedback, we may use them to improve Stelaris without owing you anything.',
          ],
        },
        {
          title: 'Limits of our responsibility',
          paras: [
            'We work to keep Stelaris accurate and available, but we cannot promise it will always be free of errors or interruptions, and we are not responsible for what travel suppliers do. The exact limits of our liability will be set out here by legal counsel.',
          ],
        },
        {
          title: 'Ending your use',
          paras: [
            'You can stop using Stelaris and ask us to delete your account at any time. We may suspend or close an account that breaks these terms.',
          ],
        },
        {
          title: 'Changes to these terms',
          paras: [
            'If we change these terms, we will post the new version here with its date and, for important changes, tell you by email before they take effect.',
          ],
        },
        {
          title: 'Governing law',
          paras: [
            'The law that governs these terms and where disputes are handled will be confirmed by legal counsel and stated here.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      summary: [
        'Today we only collect what you type into the waitlist form and basic information about how the site is used.',
        'We use it to email you about early access and to improve Stelaris. We do not sell your personal information.',
        'You can unsubscribe, or ask us to see, correct or delete your information, at any time.',
      ],
      sections: [
        {
          title: 'What this policy covers',
          paras: [
            'This policy explains what personal information Stelaris collects, why, and the choices you have. It covers this website, the waitlist and, once it opens, the Stelaris app.',
          ],
        },
        {
          title: 'What we collect today',
          paras: ['When you join the waitlist we collect:'],
          items: [
            'your email address (required);',
            'your first name and how you usually travel, if you choose to tell us;',
            'your consent to receive emails, which button you used to join, and the date.',
          ],
        },
        {
          title: 'How the site is used',
          paras: [
            'We may count page visits and button clicks, together with general information such as your browser, device type and approximate region, to understand what works on the site. See the cookie policy for details.',
          ],
        },
        {
          title: 'What the app will collect',
          paras: ['When the app opens, it will also hold what you add to it:'],
          items: [
            'account details such as your name and email;',
            'trip details such as destinations, dates, bookings and itineraries;',
            'travel documents you choose to upload, such as a passport, visa or boarding pass.',
          ],
        },
        {
          title: 'How we use your information',
          paras: ['We use it to:'],
          items: [
            'email you about early access and, if you join, about your account;',
            'run Stelaris and the services you ask for, including bookings our team makes for members;',
            'improve the site and the app;',
            'keep Stelaris secure and meet legal obligations.',
          ],
        },
        {
          title: 'Travel documents',
          paras: [
            'Documents you upload are for your trips. They are visible to you and, for members, to the Stelaris advisors handling your trip. How they are protected and how long they are kept will be described here before the app opens.',
          ],
        },
        {
          title: 'Who we share it with',
          paras: ['We do not sell your personal information. We share it only:'],
          items: [
            'with service providers that help us run Stelaris (for example hosting, email and analytics), under contract;',
            'with airlines, hotels and other suppliers when you ask us to book for you;',
            'when the law requires it.',
          ],
        },
        {
          title: 'How long we keep it',
          paras: [
            'We keep waitlist information until early access opens or until you unsubscribe, whichever comes first, and account information for as long as your account is open. After that we delete it, unless the law requires us to keep it longer.',
          ],
        },
        {
          title: 'Your choices and rights',
          paras: [
            'Every email includes a link to unsubscribe. You can also write to us to see, correct or delete your information. Depending on the state you live in, you may have additional rights, which we will honor.',
          ],
        },
        {
          title: 'Children',
          paras: ['Stelaris is not meant for children, and we do not knowingly collect information from anyone under 18.'],
        },
        {
          title: 'Changes to this policy',
          paras: [
            'If we change this policy, we will post the new version here with its date and tell you about important changes by email.',
          ],
        },
      ],
    },
    cookies: {
      title: 'Cookie policy',
      summary: [
        'This site uses your browser’s storage to remember a few things on your device, such as whether you have joined the waitlist.',
        'We plan to use analytics to count visits and clicks. We do not use advertising cookies.',
      ],
      sections: [
        {
          title: 'Cookies and similar tools',
          paras: [
            'Cookies and browser storage are small pieces of information a website keeps on your device so it can remember things between visits.',
          ],
        },
        {
          title: 'What this site uses today',
          paras: ['The site keeps a small amount of information in your browser’s storage:'],
          items: [
            'whether you have joined the waitlist, so we don’t ask you twice;',
            'display preferences you choose on the site.',
          ],
        },
        {
          title: 'Analytics',
          paras: [
            'We plan to use Google Analytics to count page visits and clicks on our buttons. Before it is turned on, this section will list the cookies it sets and how to opt out.',
          ],
        },
        {
          title: 'Managing them',
          paras: [
            'You can clear cookies and site data, or block them, in your browser settings. If you do, the site will forget your choices on this device.',
          ],
        },
        {
          title: 'Changes to this policy',
          paras: ['If we change this policy, we will post the new version here with its date.'],
        },
      ],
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
  phoneLabel: 'Stelaris itinerary screen for a Santorini trip, May 20 to 27',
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
    role: 'Stelaris advisor',
    message: 'Your quote for Santorini is ready.',
    quote: { title: '7 nights · Oia hotel, transfers, sailing tour', price: '$4,180', per: 'for 2' },
    status: 'Quote ready',
    approve: 'Approve',
    changes: 'Request changes',
  },
} as const

/**
 * Interactive demos (v1.1, December 14, 2026): every section has something to try.
 * All data is a demo trip (Santorini, May 20 – 27); nothing here is a product promise beyond
 * LANDING_SPEC §3. Drafted copy.
 */
export const play = {
  demoLabel: (what: string) => `Interactive demo: ${what}`,
  itinerary: {
    // Map pins per day (viewBox 240 × 330). The hotel is the start of every route.
    hotel: { x: 120, y: 150 },
    pins: [
      [
        { x: 168, y: 262 },
        { x: 104, y: 56 },
      ],
      [
        { x: 66, y: 206 },
        { x: 80, y: 74 },
      ],
      [{ x: 146, y: 236 }],
    ],
    // Time from one stop to the next, shown in the list view of the selected day.
    legs: [['25 min drive', '35 min drive'], ['15 min drive', '10 min walk'], ['20 min drive']],
    hotelLabel: 'Hotel',
    stamp: (day: string, stops: number) => `${day} · ${stops} ${stops === 1 ? 'stop' : 'stops'}`,
    mapLabel: (day: string, stops: number) =>
      `Map of ${day.toLowerCase()} with ${stops} ${stops === 1 ? 'stop' : 'stops'} joined by a route from the hotel`,
    pickDay: 'Choose a day',
    viewLabel: 'Itinerary view',
    orderNote: 'Ordered by distance from your hotel',
  },
  wallet: {
    scanning: 'Scanning…',
    scanAgain: 'Start over',
    scanned: { kind: 'boarding', title: 'Ferry ticket', code: 'BS 2207', meta: 'May 27 · Thira → Piraeus' },
    scannedStamp: 'Ferry ticket recognized',
    filed: 'Filed to your Santorini trip',
    show: 'Show details',
  },
  swipe: {
    cards: [
      {
        title: 'Sailing boat tour',
        meta: 'Santorini caldera · 5 hours',
        tag: 'Outdoors',
        photo: 'sailboat',
        icon: 'sail',
      },
      { title: 'Sunset in Oia', meta: 'Castle viewpoint · 1 hour', tag: 'Views', photo: 'santorini', icon: 'sunset' },
      { title: 'Wine tasting', meta: 'Pyrgos · 2 hours', tag: 'Food & drink', photo: null, icon: 'wine' },
      { title: 'Red Beach and Akrotiri', meta: 'Guided visit · 3 hours', tag: 'History', photo: null, icon: 'pin' },
      { title: 'Lunch in Ammoudi Bay', meta: 'Seafood by the water', tag: 'Food & drink', photo: null, icon: 'food' },
    ],
    count: (n: number, total: number) => `${n} of ${total}`,
    hint: 'Drag the card, or use the buttons',
    keepStamp: 'Keep',
    skipStamp: 'Skip',
    doneTitle: (kept: number) => (kept === 1 ? 'You kept 1 activity' : `You kept ${kept} activities`),
    doneBody: 'Stelaris fits them into your days.',
    restart: 'Start over',
    kept: (title: string) => `Kept: ${title}`,
    skipped: (title: string) => `Skipped: ${title}`,
  },
  timeline: {
    byDay: [
      [
        { time: '10:45 AM', title: 'Arrive in Santorini', meta: 'AA123 · JTR' },
        { time: '12:00 PM', title: 'Private transfer', meta: 'To your hotel' },
        { time: '3:00 PM', title: 'Hotel check-in', meta: 'Oia' },
        { time: '8:00 PM', title: 'Dinner reservation', meta: 'Table for 2' },
      ],
      [
        { time: '10:00 AM', title: 'Sailing boat tour', meta: 'Caldera · 5 h' },
        { time: '3:00 PM', title: 'Lunch in Ammoudi Bay', meta: 'Table for 2' },
        { time: '6:00 PM', title: 'Back at the hotel', meta: 'Free time' },
        { time: '7:30 PM', title: 'Sunset in Oia', meta: 'Castle viewpoint' },
      ],
      [
        { time: '10:00 AM', title: 'Akrotiri ruins', meta: 'Guided visit' },
        { time: '1:00 PM', title: 'Red Beach', meta: 'Swim stop' },
        { time: '5:00 PM', title: 'Wine tasting', meta: 'Pyrgos' },
        { time: '8:30 PM', title: 'Dinner in Fira', meta: 'Table for 2' },
      ],
      [
        { time: '9:00 AM', title: 'Hike Fira to Oia', meta: '10 km · 3 h' },
        { time: '1:30 PM', title: 'Lunch in Oia', meta: 'Terrace' },
        { time: '4:00 PM', title: 'Spa afternoon', meta: 'At the hotel' },
        { time: '8:00 PM', title: 'Dinner', meta: 'Imerovigli' },
      ],
      [
        { time: '10:00 AM', title: 'Pottery class', meta: 'Megalochori' },
        { time: '1:00 PM', title: 'Beach day', meta: 'Perissa' },
        { time: '6:00 PM', title: 'Free evening', meta: 'Your pick' },
        { time: '9:00 PM', title: 'Night walk', meta: 'Fira' },
      ],
    ],
    markDone: (title: string) => `Mark “${title}” as done`,
    progress: (done: number, total: number) => `${done} of ${total} done`,
  },
  alerts: {
    rows: [
      { key: 'checkin', title: 'Check-in reminders', meta: 'AA123 · JFK → JTR' },
      { key: 'weather', title: 'Weather', meta: 'Wind and heat for your plans' },
      { key: 'advisory', title: 'Travel advisories', meta: 'Greece · Level 1' },
    ],
    test: 'Send a test alert',
    allOff: 'All alerts are off. Turn one on to try it.',
    samples: {
      checkin: { title: 'Check-in is open', body: 'AA123 · JFK → JTR. Seat 14A is saved.' },
      weather: { title: 'Wind in the caldera tomorrow', body: 'Your sailing tour may move to the afternoon.' },
      advisory: { title: 'Greece · Level 1', body: 'Exercise normal precautions. No changes today.' },
    },
    now: 'now',
    dismiss: 'Dismiss',
  },
  quote: {
    approvedStamp: 'Approved',
    approvedBody: 'María books it and the confirmations land in your Wallet.',
    undo: 'Undo',
    changesTitle: 'What should change?',
    changes: ['A cheaper hotel', 'One more night', 'Different dates', 'Skip the sailing tour'],
    send: 'Send to María',
    cancel: 'Cancel',
    sentStamp: 'Changes sent',
    sentBody: (n: number) => `${n === 1 ? 'One change' : `${n} changes`} sent. The updated quote appears here.`,
    back: 'Back to the quote',
  },
  how: {
    autoplay: 'Playing the steps',
    pause: 'Pause',
    play: 'Play',
    next: 'Next step',
    restart: 'Back to step 1',
    stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
    wizard: {
      destinationLabel: 'Where to',
      destination: 'Santorini, Greece',
      datesLabel: 'When',
      dates: 'May 20 – 27',
      whoLabel: 'Who’s coming',
      travelers: (n: number) => (n === 1 ? '1 traveler' : `${n} travelers`),
      less: 'One traveler less',
      more: 'One traveler more',
    },
  },
  problem: {
    fixes: [
      'Bookings filed in your Wallet.',
      'Plans in one day-by-day itinerary.',
      'Documents a tap away at the gate.',
    ],
    tidy: 'Put it all in Stelaris',
    mess: 'Show the mess again',
  },
  twoWays: {
    question: 'Which sounds like you?',
    self: 'I like planning it myself',
    withRovai: 'I’d rather hand it off',
    fit: 'Your fit',
    seePlan: (plan: string) => `See the ${plan} plan`,
  },
  about: {
    flip: 'Turn the postcard over',
    flipBack: 'Turn it back',
    to: 'To: every traveler',
    message: 'Great trips shouldn’t be scattered across too many places. We built Stelaris to keep yours in one.',
    from: 'The Stelaris team',
    postmark: 'Stelaris · 2027',
  },
  trust: {
    doc: 'Passport',
    masked: '•••• •••• 4821',
    revealed: 'X12 904 821',
    hold: 'Hold to reveal',
    holding: 'Keep holding…',
    shown: 'Only you can see this. Hiding again…',
  },
} as const
