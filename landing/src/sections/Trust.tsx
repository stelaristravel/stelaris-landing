import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useReveal } from '../lib/useReveal'
import { Eye, Layers, LockKeyhole, UsersRound, type LucideIcon } from 'lucide-react'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { play, trust } from '../content/copy'
import { cn } from '../lib/cn'

const icons: LucideIcon[] = [Layers, UsersRound, LockKeyhole]

/**
 * Why Rovai (LANDING_SPEC §3.9): a trust strip of three cells in one hairline frame.
 * No certifications, partners or user counts that don't exist yet.
 */
export function Trust() {
  const reveal = useReveal<HTMLUListElement>()
  return (
    <Section aria-labelledby="trust-title">
      <SectionHeader id="trust-title" title={trust.title} size="md" />
      <ul
        ref={reveal}
        className="mt-8 grid divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        {trust.items.map((item, i) => {
          const Icon = icons[i]
          return (
            <li
              key={item.title}
              className="trust-item rv-rise flex flex-col gap-4 p-6 md:p-8"
              style={{ '--d': `${i * 90}ms` } as CSSProperties}
            >
              <span
                style={{ '--d': `${i * 90 + 140}ms` } as CSSProperties}
                className="trust-icon rv-pop grid size-10 place-items-center rounded-full bg-olive-50 text-olive-600"
              >
                <Icon aria-hidden className="size-5" strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 max-w-[36ch] text-base text-ink-2">{item.body}</p>
                {i === 2 && <HoldToReveal />}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

/**
 * v1.1, interactive ("Private by design"): press and hold to see a document number, like in the
 * app. Holding is deliberate (1s linear fill, clip-path); letting go early snaps back fast (200ms).
 * Asymmetric on purpose (Emil): slow where the visitor decides, fast where the system answers.
 * The number hides itself again after 3s. Space or Enter held down works the same way.
 */
function HoldToReveal() {
  const t = play.trust
  const [holding, setHolding] = useState(false)
  const [shown, setShown] = useState(false)
  const timer = useRef(0)
  // The reveal runs on a timer matched to the 1s fill, so it never depends on paint events.
  const holdTimer = useRef(0)
  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(holdTimer.current)
    },
    [],
  )

  const start = () => {
    if (shown) return
    setHolding(true)
    clearTimeout(holdTimer.current)
    holdTimer.current = window.setTimeout(reveal, 1000)
  }
  const stop = () => {
    clearTimeout(holdTimer.current)
    setHolding(false)
  }
  const reveal = () => {
    setHolding(false)
    setShown(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setShown(false), 3000)
  }

  return (
    <div className="mt-5 flex flex-col gap-3">
      <div className="flex items-center gap-3 rounded-md border border-line bg-paper px-3 py-2.5">
        <LockKeyhole
          aria-hidden
          className={cn(
            'size-4 shrink-0 transition-colors duration-(--dur-base)',
            shown ? 'text-olive-600' : 'text-ink-3',
          )}
          strokeWidth={1.5}
        />
        <span className="text-sm text-ink-2">{t.doc}</span>
        <span aria-live="polite" className="ml-auto font-mono text-sm text-ink tabular-nums">
          <span key={String(shown)} className="swap-in inline-block">
            {shown ? t.revealed : t.masked}
          </span>
        </span>
      </div>
      <button
        type="button"
        data-holding={holding}
        disabled={shown}
        onPointerDown={(e) => {
          try {
            e.currentTarget.setPointerCapture(e.pointerId)
          } catch {
            // no capture for synthetic pointers; holding still works
          }
          start()
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
            e.preventDefault()
            start()
          }
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') stop()
        }}
        onBlur={stop}
        className="hold-button relative inline-flex h-11 items-center justify-center gap-2 self-start overflow-hidden rounded-md border border-line-strong bg-surface px-4 text-sm font-semibold text-ink select-none transition-transform duration-(--dur-fast) ease-soft [-webkit-touch-callout:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500 active:scale-[0.97] disabled:opacity-100 motion-reduce:active:scale-100"
      >
        <Eye aria-hidden className="size-4" strokeWidth={1.75} />
        {shown ? t.shown : holding ? t.holding : t.hold}
        {/* The fill: an olive copy of the button revealed left to right while held. */}
        <span
          aria-hidden
          className="hold-fill absolute inset-0 flex items-center justify-center gap-2 bg-olive-600 text-white"
        >
          <Eye className="size-4" strokeWidth={1.75} />
          {t.holding}
        </span>
      </button>
    </div>
  )
}
