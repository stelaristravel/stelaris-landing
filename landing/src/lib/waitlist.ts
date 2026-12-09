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

export type WaitlistEntry = {
  email: string
  firstName?: string
  travelStyle?: string
  consent: boolean
  source: 'hero' | 'final' | 'nav' | 'plans'
}

export type WaitlistResult = { ok: true } | { ok: false; reason: 'duplicate' | 'invalid' | 'network' }

/** Shared by the form (client-side check) and the adapter (server-side check). */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const STORAGE_KEY = 'rovai.waitlist'

type StoredEntry = WaitlistEntry & { createdAt: string }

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

  const email = entry.email.trim().toLowerCase()
  if (!EMAIL_PATTERN.test(email) || !entry.consent) return { ok: false, reason: 'invalid' }

  if (import.meta.env.DEV && email.split('@')[0].endsWith('+error')) {
    return { ok: false, reason: 'network' }
  }

  try {
    const entries = readEntries()
    if (entries.some((e) => e.email === email)) return { ok: false, reason: 'duplicate' }

    const firstName = entry.firstName?.trim() || undefined
    const travelStyle = entry.travelStyle || undefined
    entries.push({ ...entry, email, firstName, travelStyle, createdAt: new Date().toISOString() })
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    return { ok: true }
  } catch {
    // Storage blocked or full: treat like a failed request.
    return { ok: false, reason: 'network' }
  }
}
