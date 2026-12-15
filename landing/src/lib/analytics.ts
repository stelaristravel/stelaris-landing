/**
 * Analytics stub (LANDING_SPEC §4). Logs to the console in dev; GA4 gets wired in later.
 */

export type AnalyticsEvent =
  | 'waitlist_view_form'
  | 'waitlist_popup_open'
  | 'waitlist_submit'
  | 'waitlist_success'
  | 'waitlist_error'
  | 'cta_click'
  | 'faq_open'

export function track(event: AnalyticsEvent, props: Record<string, unknown> = {}) {
  if (import.meta.env.DEV) {
    console.info('[analytics]', event, props)
  }
  // Later: window.gtag?.('event', event, props)
}
