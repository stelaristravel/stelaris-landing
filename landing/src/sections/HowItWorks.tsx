import { ArrowRight, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { BentoTile } from '../components/BentoTile'
import { CheckinAlert } from '../components/fragments/Alerts'
import { ItineraryList } from '../components/fragments/Itinerary'
import { WalletRow } from '../components/fragments/Wallet'
import { SwipeDeck } from '../components/demos/SwipeDeck'
import { DemoButton, pressable } from '../components/demos/ui'
import { RouteLine, StepMarker } from '../components/RouteLine'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { demo, howItWorks, play } from '../content/copy'
import { cn } from '../lib/cn'
import { SECTION_IDS } from '../lib/links'
import { useReveal } from '../lib/useReveal'

/** Time per step while the steps play by themselves. */
const STEP_MS = 5000

/**
 * How it works (LANDING_SPEC §3.4): four steps joined by the dashed route line, horizontal from lg,
 * vertical below. The sequence is real, so numbers carry information.
 *
 * v1.1, interactive: every step is a button and opens a working preview of that step below
 * (trip wizard, swipe deck, itinerary, travel day). While the section is on screen the steps play
 * by themselves, one every 5s, with a progress line under the current one; hovering or focusing
 * the section pauses them, there's a Pause button (WCAG 2.2.2), and the first click on anything
 * hands control to the visitor for good. The timer is the progress line's own CSS animation, so
 * reduced motion (no animation) means no autoplay, and a hidden tab never skips ahead.
 */
export function HowItWorks() {
  const steps = howItWorks.steps
  const last = steps.length - 1
  const reveal = useReveal<HTMLOListElement>()
  const sectionRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true) // the visitor hasn't taken over yet
  const [paused, setPaused] = useState(false) // Pause button
  const [hold, setHold] = useState(false) // hover / focus inside
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = auto && !paused && !hold && inView
  const go = (i: number) => {
    setAuto(false)
    setActive(i)
  }

  return (
    <Section id={SECTION_IDS.how} aria-labelledby="how-title">
      <SectionHeader id="how-title" title={howItWorks.title} />
      <div
        ref={sectionRef}
        onPointerEnter={() => setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false)
        }}
      >
        <ol ref={reveal} className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => {
            const state = i < active ? 'done' : i === active ? 'current' : 'upcoming'
            return (
              // Process moment (BRAND §11, v1.1): each step lights up, its text follows, then the
              // route draws on to the next one. One beat per step (~240ms).
              <li key={step.title} className="relative" style={{ '--step': `${i * 240}ms` } as CSSProperties}>
                {i < last && (
                  <>
                    <RouteLine
                      orientation="vertical"
                      tone={i < active ? 'olive' : 'muted'}
                      className="rv-draw-y absolute top-12 -bottom-6 left-[19px] transition-colors duration-(--dur-slow) [--d:calc(var(--step)_+_160ms)] lg:hidden"
                    />
                    <RouteLine
                      tone={i < active ? 'olive' : 'muted'}
                      className="rv-draw-x absolute top-5 right-[-1.5rem] left-12 hidden transition-colors duration-(--dur-slow) [--d:calc(var(--step)_+_160ms)] lg:block"
                    />
                  </>
                )}
                <button
                  type="button"
                  aria-pressed={i === active}
                  aria-controls="how-preview"
                  onClick={() => go(i)}
                  className="group/step flex w-full gap-5 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-500 lg:flex-col lg:gap-6"
                >
                  <StepMarker
                    n={i + 1}
                    state={state}
                    className="rv-pop transition-[background-color,border-color,color,scale] duration-(--dur-base) ease-soft [--d:var(--step)] group-hover/step:scale-105"
                  />
                  <span className="rv-rise block pt-1.5 [--d:calc(var(--step)_+_60ms)] lg:pt-0">
                    <span
                      className={cn(
                        'block font-display text-xl tracking-(--tracking-heading) transition-colors duration-(--dur-base) md:text-2xl',
                        i === active ? 'text-ink' : 'text-ink-2 group-hover/step:text-ink',
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="mt-2 block max-w-[34ch] text-base text-ink-2">{step.body}</span>
                    {/* Progress while the steps play by themselves; it also is the timer. */}
                    <span
                      aria-hidden
                      className="mt-4 block h-0.5 w-full max-w-[12rem] overflow-hidden rounded-full bg-line"
                    >
                      {i === active && auto && (
                        <span
                          key={`${active}-${auto}`}
                          data-paused={!running}
                          onAnimationEnd={() => setActive((a) => (a + 1) % steps.length)}
                          className="progress-fill block h-full w-full bg-olive-600 motion-reduce:hidden"
                          style={{ '--dur-step': `${STEP_MS}ms` } as CSSProperties}
                        />
                      )}
                      {(i < active || (i === active && !auto)) && <span className="block h-full w-full bg-olive-600" />}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        <BentoTile
          id="how-preview"
          tone="sunken"
          radius="xl"
          padding="none"
          className="mt-10 grid gap-6 p-5 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:p-8 lg:p-10"
        >
          <div aria-live="polite" className="flex flex-col gap-3">
            <p key={`n-${active}`} className="swap-in font-mono text-xs tracking-[0.06em] text-olive-600 uppercase">
              {play.how.stepOf(active + 1, steps.length)}
            </p>
            <h3 key={`t-${active}`} className="swap-in text-2xl md:text-3xl [--d:40ms]">
              {steps[active].title}
            </h3>
            <p key={`b-${active}`} className="swap-in max-w-[40ch] text-base text-ink-2 [--d:80ms]">
              {steps[active].body}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {active < last ? (
                <DemoButton
                  variant="primary"
                  onClick={() => go(active + 1)}
                  icon={<ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />}
                  className="flex-row-reverse"
                >
                  {play.how.next}
                </DemoButton>
              ) : (
                <DemoButton
                  onClick={() => go(0)}
                  icon={<RotateCcw aria-hidden className="size-4" strokeWidth={1.75} />}
                >
                  {play.how.restart}
                </DemoButton>
              )}
              {auto && (
                <DemoButton
                  variant="ghost"
                  aria-pressed={paused}
                  onClick={() => setPaused((p) => !p)}
                  icon={
                    paused ? (
                      <Play aria-hidden className="size-4" strokeWidth={1.75} />
                    ) : (
                      <Pause aria-hidden className="size-4" strokeWidth={1.75} />
                    )
                  }
                  className="motion-reduce:hidden"
                >
                  {paused ? play.how.play : play.how.pause}
                </DemoButton>
              )}
            </div>
          </div>

          <div className="flex min-h-[23rem] items-center justify-center rounded-lg border border-line bg-surface p-5 shadow-(--shadow-tile)">
            <div key={active} className="swap-in w-full [--d:60ms]">
              <StepPreview step={active} onTouch={() => setAuto(false)} />
            </div>
          </div>
        </BentoTile>
      </div>
    </Section>
  )
}

/** A working preview of each step. Touching any of them hands control to the visitor. */
function StepPreview({ step, onTouch }: { step: number; onTouch: () => void }) {
  return (
    <div onPointerDownCapture={onTouch} onKeyDownCapture={onTouch}>
      {step === 0 && <TripWizard />}
      {step === 1 && <SwipeDeck compact />}
      {step === 2 && (
        <div className="mx-auto max-w-[20rem]">
          <ItineraryList days={demo.itinerary.days.slice(0, 2)} dense />
        </div>
      )}
      {step === 3 && (
        <div className="mx-auto flex max-w-[22rem] flex-col gap-3">
          <div className="notify-now rounded-md border border-line bg-surface p-3 shadow-(--shadow-tile)">
            <CheckinAlert newDot pingDelay="420ms" />
          </div>
          <div className="divide-y divide-line rounded-md border border-line bg-surface px-3">
            {demo.wallet.docs.slice(0, 2).map((d) => (
              <WalletRow key={d.title} doc={d} className="py-1" />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/** Step 1: where, when and who. The traveler count is live. */
function TripWizard() {
  const w = play.how.wizard
  const [n, setN] = useState(2)
  return (
    <div className="mx-auto flex max-w-[20rem] flex-col gap-3">
      <Field label={w.destinationLabel}>{w.destination}</Field>
      <Field label={w.datesLabel}>{w.dates}</Field>
      <Field label={w.whoLabel}>
        <span className="flex items-center justify-between gap-3">
          <span aria-live="polite" className="tabular-nums">
            {w.travelers(n)}
          </span>
          <span className="flex items-center gap-1.5">
            <StepperButton label={w.less} disabled={n <= 1} onClick={() => setN((v) => Math.max(1, v - 1))}>
              <Minus aria-hidden className="size-4" strokeWidth={1.75} />
            </StepperButton>
            <StepperButton label={w.more} disabled={n >= 8} onClick={() => setN((v) => Math.min(8, v + 1))}>
              <Plus aria-hidden className="size-4" strokeWidth={1.75} />
            </StepperButton>
          </span>
        </span>
      </Field>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-md border border-line-strong bg-surface px-3 py-2">
      <p className="text-xs text-ink-3">{label}</p>
      <div className="mt-0.5 text-sm font-medium text-ink">{children}</div>
    </div>
  )
}

function StepperButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled?: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "relative grid size-8 place-items-center rounded-full border border-line-strong bg-surface text-ink before:absolute before:-inset-1.5 before:content-[''] hover:bg-sunken disabled:opacity-40",
        pressable,
      )}
    >
      {children}
    </button>
  )
}
