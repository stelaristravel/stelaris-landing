/**
 * Waitlist adapter (LANDING_SPEC §4). Components must only use `submitWaitlist`.
 *
 * Now: a mock. It waits 600–900ms, keeps entries in localStorage and answers `duplicate`
 * when the email is already stored.
 * Later: keep the signature and replace the body of `submitWaitlist` with the real backend call
 * (e.g. Supabase insert + an email to Paz). Map the backend's answers onto WaitlistResult:
 * unique-violation → 'duplicate', validation error → 'invalid', anything else → 'network'.
 *
 * Testing (dev only): an email whose name part ends in "+error" (e.g. test+error@example.com)
 * returns 'network', so the Error state can be seen. To start over, clear the localStorage key
 * `rovai.waitlist` (DevTools → Application → Local storage).
 */

export type ContactType = 'email' | 'phone'

export type WaitlistEntry = {
  /** Email address or phone number entered in the single waitlist field. */
  contact: string
  contactType?: ContactType
  firstName?: string
  travelStyle?: string
  consent: boolean
  // 'popup' (v1.1): the floating Join button's pop-up form; not in LANDING_SPEC §4's original list.
  source: 'hero' | 'final' | 'nav' | 'plans' | 'popup'
}

export type WaitlistResult = { ok: true } | { ok: false; reason: 'duplicate' | 'invalid' | 'network' }

/** Shared by the form (client-side check) and the adapter (server-side check). */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Allows international or local phone numbers (7–15 digits with optional +, spaces, dashes, dots, parens). */
const PHONE_CHARS_PATTERN = /^\+?[\d\s().-]{7,24}$/

export function detectContactType(value: string): ContactType | null {
  const trimmed = value.trim()
  if (!trimmed) return null
  if (EMAIL_PATTERN.test(trimmed)) return 'email'
  if (PHONE_CHARS_PATTERN.test(trimmed)) {
    const digits = trimmed.replace(/\D/g, '')
    if (digits.length >= 7 && digits.length <= 15) return 'phone'
  }
  return null
}

export function isValidContact(value: string): boolean {
  return detectContactType(value) !== null
}

function normalizeContact(value: string, type: ContactType): string {
  const trimmed = value.trim()
  if (type === 'email') return trimmed.toLowerCase()
  const hasPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/\D/g, '')
  return hasPlus ? `+${digits}` : digits
}

const STORAGE_KEY = 'rovai.waitlist'

/** Fired on window after a successful sign-up (any form). The floating Join button hides on it. */
export const WAITLIST_JOINED_EVENT = 'rovai:waitlist-joined'

type StoredEntry = WaitlistEntry & { email?: string; phone?: string; createdAt: string }

function readEntries(): StoredEntry[] {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as StoredEntry[]) : []
  } catch {
    return []
  }
}

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

export async function submitWaitlist(entry: WaitlistEntry): Promise<WaitlistResult> {
  await wait(600 + Math.random() * 300)

  const contactType = detectContactType(entry.contact)
  if (!contactType || !entry.consent) return { ok: false, reason: 'invalid' }

  const normalized = normalizeContact(entry.contact, contactType)

  if (import.meta.env.DEV && contactType === 'email' && normalized.split('@')[0].endsWith('+error')) {
    return { ok: false, reason: 'network' }
  }

  try {
    const entries = readEntries()
    if (
      entries.some((e) => {
        const stored = e.contact ?? e.email ?? ''
        return stored === normalized
      })
    ) {
      return { ok: false, reason: 'duplicate' }
    }

    const firstName = entry.firstName?.trim() || undefined
    const travelStyle = entry.travelStyle || undefined
    entries.push({
      ...entry,
      contact: normalized,
      contactType,
      ...(contactType === 'email' ? { email: normalized } : { phone: normalized }),
      firstName,
      travelStyle,
      createdAt: new Date().toISOString(),
    })
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    return { ok: true }
  } catch {
    // Storage blocked or full: treat like a failed request.
    return { ok: false, reason: 'network' }
  }
}
