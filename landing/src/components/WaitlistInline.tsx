import { CircleCheck, Info, RotateCw } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { legal, waitlist } from '../content/copy'
import { track } from '../lib/analytics'
import { cn } from '../lib/cn'
import { ROUTES } from '../lib/links'
import { getFormSource } from '../lib/waitlistForm'
import {
  detectContactType,
  EMAIL_PATTERN,
  submitWaitlist,
  WAITLIST_JOINED_EVENT,
  type ContactType,
  type WaitlistEntry,
} from '../lib/waitlist'
import { Button } from './Button'
import { Checkbox, Input, Select } from './Input'
import { Sheet } from './Sheet'

export { EMAIL_PATTERN }

/**
 * Inline waitlist form (LANDING_SPEC §4) for the hero and the final CTA band.
 *
 * Flow: email + consent → "Tell us a bit more — optional" sheet (Save or Skip; closing it counts
 * as Skip) → one call to submitWaitlist → result. Calling the adapter once, after the optional step,
 * means saving a first name can never come back as 'duplicate'.
 *
 * States (§4 table): idle · invalid · loading · success · already joined · error (with Retry).
 * The consent checkbox sits under the email field (decision of 2026-12-08: the spec asks for a
 * required consent box and for email-only inline forms).
 */
type WaitlistInlineProps = {
  source: WaitlistEntry['source']
  /** id for the email field (the nav and plan buttons focus the hero one). */
  inputId?: string
  tone?: 'default' | 'onDark'
  /** Start on the email field when this form opens inside a dialog (the floating Join pop-up). */
  autoFocus?: boolean
  className?: string
}

type Status = 'idle' | 'details' | 'loading' | 'success' | 'duplicate' | 'error'

export function WaitlistInline({
  source,
  inputId,
  tone = 'default',
  autoFocus = false,
  className,
}: WaitlistInlineProps) {
  const [contact, setContact] = useState('')
  const [consent, setConsent] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [travelStyle, setTravelStyle] = useState('')
  const [contactError, setContactError] = useState<string | null>(null)
  const [consentError, setConsentError] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [submitted, setSubmitted] = useState<{ contact: string; type: ContactType }>({
    contact: '',
    type: 'email',
  })

  const rootRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLInputElement>(null)
  const consentRef = useRef<HTMLInputElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const retryRef = useRef<HTMLDivElement>(null)
  /** The entry being sent, kept for Retry. */
  const pending = useRef<WaitlistEntry | null>(null)
  const onDark = tone === 'onDark'

  // waitlist_view_form: once, when at least half of the form is on screen.
  useEffect(() => {
    const el = rootRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          track('waitlist_view_form', { source })
          io.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [source])

  // Move focus to the result so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (status === 'success' || status === 'duplicate') resultRef.current?.focus()
    if (status === 'error') retryRef.current?.querySelector('button')?.focus()
  }, [status])

  const send = async (entry: WaitlistEntry) => {
    pending.current = entry
    setStatus('loading')
    track('waitlist_submit', {
      source: entry.source,
      first_name: Boolean(entry.firstName),
      travel_style: entry.travelStyle ?? null,
    })
    const result = await submitWaitlist(entry)
    if (result.ok) {
      track('waitlist_success', { source: entry.source })
      window.dispatchEvent(new Event(WAITLIST_JOINED_EVENT))
      const type = entry.contactType ?? detectContactType(entry.contact) ?? 'email'
      setSubmitted({ contact: entry.contact.trim(), type })
      setStatus('success')
      return
    }
    track('waitlist_error', { source: entry.source, reason: result.reason })
    if (result.reason === 'duplicate') {
      setStatus('duplicate')
    } else if (result.reason === 'invalid') {
      setStatus('idle')
      setContactError(waitlist.invalid)
      contactRef.current?.focus()
    } else {
      setStatus('error')
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (status === 'loading' || status === 'details') return
    const contactType = detectContactType(contact)
    setContactError(contactType ? null : waitlist.invalid)
    setConsentError(consent ? null : waitlist.more.consentRequired)
    if (!contactType) return contactRef.current?.focus()
    if (!consent) return consentRef.current?.focus()
    setStatus('details')
  }

  /** Save or Skip in the optional step. The sheet closes, then the form goes into loading. */
  const finishDetails = (withDetails: boolean) => {
    if (status !== 'details') return
    const contactType = detectContactType(contact) ?? undefined
    void send({
      contact: contact.trim(),
      contactType,
      consent,
      source: source === 'hero' || source === 'final' ? getFormSource(source) : source,
      ...(withDetails && firstName.trim() ? { firstName: firstName.trim() } : {}),
      ...(withDetails && travelStyle ? { travelStyle } : {}),
    })
  }

  /** Back to the form without sending: the contact field is focused so it can be fixed. */
  const changeContact = () => {
    if (status !== 'details') return
    setStatus('idle')
    // After the sheet's exit (the dialog returns focus to the submit button first).
    window.setTimeout(() => contactRef.current?.focus(), 260)
  }

  const loading = status === 'loading'

  if (status === 'success' || status === 'duplicate') {
    const Icon = status === 'success' ? CircleCheck : Info
    return (
      <div ref={rootRef} data-waitlist={source} className={cn('w-full max-w-[34rem]', className)}>
        <div
          ref={resultRef}
          tabIndex={-1}
          role="status"
          className={cn(
            'flex items-start gap-3 rounded-lg border p-5 outline-none animate-[rise-in_var(--dur-slow)_var(--ease-soft)] motion-reduce:animate-[fade-in_var(--dur-slow)_var(--ease-soft)]',
            onDark ? 'border-white/20 bg-white/10 text-white' : 'border-line bg-surface text-ink',
          )}
        >
          <Icon
            aria-hidden
            // Peak-end moment: the check is pressed onto the card like a stamp, just after it rises in.
            className={cn(
              'mt-0.5 size-6 shrink-0',
              'animate-[stamp-press_280ms_var(--ease-soft)_140ms_both] motion-reduce:animate-[fade-in_var(--dur-slow)_var(--ease-soft)]',
              onDark ? 'text-olive-200' : status === 'success' ? 'text-success' : 'text-info',
            )}
            strokeWidth={1.75}
          />
          {status === 'success' ? (
            <div>
              <p className="font-display text-xl font-[450] tracking-(--tracking-heading)">{waitlist.successTitle}</p>
              <p className={cn('mt-1 text-base', onDark ? 'text-olive-100' : 'text-ink-2')}>
                {waitlist.successBody(submitted.contact, submitted.type === 'phone')}
              </p>
            </div>
          ) : (
            <p className="text-base">{waitlist.duplicate}</p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div ref={rootRef} data-waitlist={source} className={cn('w-full max-w-[34rem]', className)}>
      <form noValidate onSubmit={onSubmit} aria-busy={loading || undefined}>
        {/* Mobile: email, consent, button (check before you submit). sm+: email + button in one row,
            consent under it. DOM order stays email → consent → button for keyboard users. */}
        <div className="flex flex-col gap-2.5 sm:grid sm:grid-cols-[1fr_auto] sm:items-start sm:gap-x-2.5 sm:gap-y-1">
          <Input
            ref={contactRef}
            id={inputId}
            type="text"
            name="contact"
            autoComplete="email"
            data-autofocus={autoFocus || undefined}
            label={waitlist.emailLabel}
            labelHidden
            placeholder={waitlist.emailPlaceholder}
            value={contact}
            disabled={loading}
            onChange={(e) => {
              setContact(e.target.value)
              if (contactError) setContactError(null)
            }}
            error={contactError}
            tone={tone}
            wrapperClassName="sm:col-start-1 sm:row-start-1"
            className="md:h-11"
          />
          <Checkbox
            ref={consentRef}
            name="consent"
            label={waitlist.more.consentLabel}
            checked={consent}
            disabled={loading}
            onChange={(e) => {
              setConsent(e.target.checked)
              if (consentError) setConsentError(null)
            }}
            error={consentError}
            tone={tone}
            className="sm:col-span-2 sm:row-start-2"
          />
          <Button
            type="submit"
            variant={onDark ? 'inverse' : 'primary'}
            loading={loading}
            loadingText={waitlist.submitting}
            className="sm:col-start-2 sm:row-start-1 md:h-11"
          >
            {waitlist.submit}
          </Button>
        </div>

        {status === 'error' ? (
          <div
            ref={retryRef}
            role="alert"
            className={cn(
              'mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-sm px-3 py-1.5 text-sm',
              'animate-[rise-in_var(--dur-base)_var(--ease-soft)] motion-reduce:animate-[fade-in_var(--dur-base)_var(--ease-soft)]',
              onDark ? 'bg-danger-bg text-danger' : 'border border-danger/30 bg-danger-bg text-danger',
            )}
          >
            <span>{waitlist.error}</span>
            <Button
              type="button"
              variant="ghost"
              leadingIcon={<RotateCw aria-hidden className="size-4" strokeWidth={1.75} />}
              className="-mr-2 text-danger hover:text-danger"
              onClick={() => pending.current && void send(pending.current)}
            >
              {waitlist.retry}
            </Button>
          </div>
        ) : (
          <p className={cn('mt-1 text-sm', onDark ? 'text-olive-100' : 'text-ink-3')}>
            {waitlist.note} {/* Where the email is collected, the policy is one click away. */}
            <a
              href={ROUTES.privacy}
              className={cn(
                'rounded-xs underline underline-offset-4 transition-colors duration-(--dur-fast) focus-visible:outline-2 focus-visible:outline-offset-2',
                onDark
                  ? 'decoration-olive-200/60 hover:text-white hover:decoration-white focus-visible:outline-sand'
                  : 'decoration-line-strong hover:text-ink hover:decoration-ink-3 focus-visible:outline-olive-500',
              )}
            >
              {legal.pages.privacy.title}
            </a>
          </p>
        )}
      </form>

      <Sheet
        open={status === 'details'}
        onClose={() => finishDetails(false)}
        title={waitlist.more.title}
        closeLabel={waitlist.more.skip}
        description={
          <>
            {waitlist.more.joiningAs} <span className="font-medium break-all text-ink">{contact.trim()}</span>
            {' · '}
            <button
              type="button"
              onClick={changeContact}
              className="rounded-xs font-medium text-olive-600 underline decoration-olive-200 underline-offset-4 transition-colors duration-(--dur-fast) hover:decoration-olive-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500"
            >
              {waitlist.more.changeEmail}
            </button>
          </>
        }
      >
        <form
          noValidate
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            finishDetails(true)
          }}
        >
          <Input
            name="firstName"
            autoComplete="given-name"
            data-autofocus
            label={waitlist.more.firstNameLabel}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <Select
            name="travelStyle"
            label={waitlist.more.travelStyleLabel}
            placeholder={waitlist.more.travelStylePlaceholder}
            options={waitlist.more.travelStyles}
            value={travelStyle}
            onChange={(e) => setTravelStyle(e.target.value)}
          />
          <div className="mt-2 flex gap-3">
            <Button type="submit" className="flex-1">
              {waitlist.more.save}
            </Button>
            <Button type="button" variant="ghost" onClick={() => finishDetails(false)}>
              {waitlist.more.skip}
            </Button>
          </div>
        </form>
      </Sheet>
    </div>
  )
}
