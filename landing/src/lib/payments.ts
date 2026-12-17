import type { plans } from '../content/copy'

export type PlanSlug = (typeof plans.cards)[number]['key']

export const PAYMENTS_ENABLED = import.meta.env.VITE_PAYMENTS_ENABLED === 'true'

const APP_URL = (import.meta.env.VITE_APP_URL ?? '').trim().replace(/\/+$/, '')

if (PAYMENTS_ENABLED && !APP_URL) {
  throw new Error('VITE_APP_URL must be set when VITE_PAYMENTS_ENABLED is true')
}

export const subscribeUrl = (plan: PlanSlug) => `${APP_URL}/subscribe?plan=${encodeURIComponent(plan)}`
