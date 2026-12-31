export type ContactType = 'email' | 'phone'

export type WaitlistEntry = {
  contact: string
  contactType?: ContactType
  firstName?: string
  travelStyle?: string
  consent: boolean
  source: 'hero' | 'final' | 'nav' | 'plans' | 'popup'
}

export type WaitlistResult = { ok: true } | { ok: false; reason: 'duplicate' | 'invalid' | 'network' }

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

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

export const WAITLIST_JOINED_EVENT = 'stelaris:waitlist-joined'

const INVALID_PARAMETER = '22023'

async function normalizeContact(value: string, type: ContactType): Promise<string | null> {
  const trimmed = value.trim()
  if (type === 'email') return trimmed.toLowerCase()
  const { parsePhoneNumberFromString } = await import('libphonenumber-js')
  const phone = parsePhoneNumberFromString(trimmed, 'US')
  return phone?.isValid() ? phone.number : null
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

export async function submitWaitlist(entry: WaitlistEntry): Promise<WaitlistResult> {
  const type = detectContactType(entry.contact)
  if (!type || !entry.consent) return { ok: false, reason: 'invalid' }

  try {
    const contact = await normalizeContact(entry.contact, type)
    if (!contact) return { ok: false, reason: 'invalid' }

    const { getSupabase } = await import('./supabase')
    const supabase = getSupabase()
    const token = randomToken()

    const { error } = await supabase.rpc('join_waitlist', {
      p_contact: contact,
      p_source: entry.source,
      p_consented: true,
      p_token: token,
    })
    if (error) {
      if (import.meta.env.DEV) console.error('[waitlist]', error)
      return { ok: false, reason: error.code === INVALID_PARAMETER ? 'invalid' : 'network' }
    }

    const firstName = entry.firstName?.trim()
    if (firstName || entry.travelStyle) {
      const { error: detailsError } = await supabase.rpc('complete_waitlist', {
        p_token: token,
        p_first_name: firstName || null,
        p_travel_style: entry.travelStyle || null,
      })
      if (detailsError && import.meta.env.DEV) console.error('[waitlist]', detailsError)
    }

    return { ok: true }
  } catch (err) {
    if (import.meta.env.DEV) console.error('[waitlist]', err)
    return { ok: false, reason: 'network' }
  }
}
