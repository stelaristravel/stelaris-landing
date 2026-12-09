import { FINAL_EMAIL_ID, HERO_EMAIL_ID, SECTION_IDS } from './links'
import type { WaitlistEntry } from './waitlist'

/**
 * The nav and plan buttons don't have a form of their own: they scroll to an inline form and focus
 * its email field. The nav goes to the hero form (LANDING_SPEC §3.1); the plan cards go to the
 * final-CTA form, the nearest one below them, so the visitor keeps their place on the page.
 * The button also records where the visitor came from, so that form submits with source 'nav'
 * or 'plans' instead of its own.
 */
type FormKey = 'hero' | 'final'

const forms: Record<FormKey, { inputId: string; sectionId: string }> = {
  hero: { inputId: HERO_EMAIL_ID, sectionId: SECTION_IDS.hero },
  final: { inputId: FINAL_EMAIL_ID, sectionId: SECTION_IDS.join },
}

const sources: Record<FormKey, WaitlistEntry['source']> = { hero: 'hero', final: 'final' }

/** The source a form submits with: its own, or the button that last sent the visitor there. */
export function getFormSource(form: FormKey) {
  return sources[form]
}

export function focusWaitlistForm(form: FormKey, source: WaitlistEntry['source'] = form) {
  sources[form] = source
  const { inputId, sectionId } = forms[form]
  const input = document.getElementById(inputId) as HTMLInputElement | null
  // After a sign-up the input is gone: scroll to the success tile instead.
  const target = input ?? document.querySelector<HTMLElement>(`[data-waitlist="${form}"]`) ?? document.getElementById(sectionId)
  if (!target) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
  input?.focus({ preventScroll: true })
}
