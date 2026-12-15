import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { floatingCta } from '../content/copy'
import { SECTION_IDS } from '../lib/links'
import { track } from '../lib/analytics'
import { WAITLIST_JOINED_EVENT } from '../lib/waitlist'
import { Sheet } from './Sheet'
import { WaitlistInline } from './WaitlistInline'

/**
 * Floating "Join the waitlist" pill and its pop-up form (BRAND §11, v1.1).
 *
 * When it shows: only between the hero form and the final CTA band, i.e. while no sign-up form is
 * on screen. It never opens by itself (no interstitial); the visitor asks for it. Once someone has
 * joined, it goes away for good in this tab.
 *
 * Motion: rises in 320ms (translate 16px + scale .96 → 1, ease-soft), leaves in 220ms. It's a
 * transition, not a keyframe, so a quick scroll back and forth retargets instead of restarting.
 * The pop-up is the shared Sheet: a bottom sheet on phones, a centered dialog that scales in on md+.
 */
export function FloatingJoin() {
  const [pastHero, setPastHero] = useState(false)
  const [atFinal, setAtFinal] = useState(false)
  const [joined, setJoined] = useState(false)
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const hero = document.querySelector('[data-waitlist="hero"]')
    const final = document.getElementById(SECTION_IDS.join)
    if (!hero || !final || !('IntersectionObserver' in window)) return

    // Hero form scrolled above the screen → past it. Final band on screen or above → reached it.
    const heroIo = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0))
    const finalIo = new IntersectionObserver(([e]) => setAtFinal(e.isIntersecting || e.boundingClientRect.top < 0))
    heroIo.observe(hero)
    finalIo.observe(final)
    return () => {
      heroIo.disconnect()
      finalIo.disconnect()
    }
  }, [])

  useEffect(() => {
    const onJoined = () => setJoined(true)
    window.addEventListener(WAITLIST_JOINED_EVENT, onJoined)
    return () => window.removeEventListener(WAITLIST_JOINED_EVENT, onJoined)
  }, [])

  const shown = pastHero && !atFinal && !joined && !open

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 flex justify-center px-4 md:justify-end md:px-6">
        <button
          ref={buttonRef}
          type="button"
          data-shown={shown}
          // Hidden = out of the tab order and the accessibility tree too.
          inert={!shown}
          aria-haspopup="dialog"
          onClick={() => {
            track('waitlist_popup_open', {})
            setOpen(true)
          }}
          className="float-cta group pointer-events-auto flex h-12 origin-bottom items-center gap-3 rounded-full bg-olive-700 py-1.5 pr-1.5 pl-5 text-white shadow-(--shadow-tile-dark) ring-1 ring-olive-800/40 hover:bg-olive-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500 active:scale-[0.97] md:origin-bottom-right"
        >
          <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-olive-200 uppercase">
            {floatingCta.tag}
          </span>
          <span aria-hidden className="h-4 w-px bg-white/20" />
          <span className="text-sm font-medium">{floatingCta.label}</span>
          <span className="grid size-9 place-items-center rounded-full bg-sand text-olive-700 transition-[rotate] duration-(--dur-base) ease-soft group-hover:rotate-45">
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={2} />
          </span>
        </button>
      </div>

      <Sheet
        open={open}
        onClose={() => {
          setOpen(false)
          // Back to the pill if it's still there; otherwise let the dialog return focus as usual.
          window.setTimeout(() => buttonRef.current?.focus({ preventScroll: true }), 240)
        }}
        title={floatingCta.popupTitle}
        description={floatingCta.popupLead}
      >
        <WaitlistInline source="popup" autoFocus />
      </Sheet>
    </>
  )
}
