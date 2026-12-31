/** Section anchors and routes used across the page (LANDING_SPEC §3). */
/** Fired on window with a plan key ('free' | 'member' | 'premium'): Plans rings that card. */
export const PLAN_FOCUS_EVENT = 'stelaris:plan-focus'

export const SECTION_IDS = {
  hero: 'top',
  how: 'how',
  features: 'features',
  reviews: 'reviews',
  plans: 'plans',
  about: 'about',
  faq: 'faq',
  join: 'join',
} as const

/** The hero email field: the nav CTA scrolls here and focuses it (LANDING_SPEC §3.1). */
export const HERO_EMAIL_ID = 'hero-email'

/** The final-CTA email field: the plan cards scroll here and focus it. */
export const FINAL_EMAIL_ID = 'final-email'

export const ROUTES = {
  home: '/',
  terms: '/terms',
  privacy: '/privacy',
  cookies: '/cookies',
} as const

export const mailto = (email: string) => `mailto:${email}`
