import { Pause, Play, Quote } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { BentoTile, type TileWash } from '../components/BentoTile'
import { Container } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { Stamp } from '../components/Stamp'
import { reviews } from '../content/copy'
import { SECTION_IDS } from '../lib/links'

type Review = (typeof reviews.items)[number]

const reviewWashes: TileWash[] = ['sand', 'olive', 'mist', 'clay', 'slate']

/**
 * Reviews (v1.1): one row of review cards gliding sideways, edge to edge, faded at both sides.
 *
 * Motion: a CSS animation moves the track (two copies of the list, so it loops without a seam);
 * it runs on the compositor and works before hydration. On hover or keyboard focus the row doesn't
 * stop dead: JS eases the animation's playbackRate down to 0 over 700ms and back up over 900ms
 * (Web Animations API), so it slows like something with weight. The hovered card lifts (`.lift`).
 * A Pause button stops it for good (WCAG 2.2.2: moving content needs a way to stop it), and on
 * touch, holding a card pauses the row while the finger is down.
 * Reduced motion: no movement; the row becomes a normal horizontal scroller.
 *
 * Content: SAMPLE reviews until real ones exist; every sample card shows a "Sample" tag (copy.ts).
 */
export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const hold = useRef({ hover: false, focus: false, touch: false })
  const rate = useRef(1)
  const raf = useRef(0)
  const anySample = reviews.items.some((r) => r.sample)

  const ramp = (target: number) => {
    const anim = trackRef.current?.getAnimations()[0]
    if (!anim) return
    cancelAnimationFrame(raf.current)
    const from = rate.current
    const duration = target < from ? 700 : 900
    // The clock starts at the first frame: a frame's timestamp can be earlier than "now" here, and
    // a negative t would push the rate past its target (even below 0, running the row backwards).
    let start = -1
    const step = (now: number) => {
      if (start < 0) start = now
      const t = Math.min(1, Math.max(0, (now - start) / duration))
      const eased = 1 - Math.pow(1 - t, 3)
      rate.current = from + (target - from) * eased
      anim.playbackRate = rate.current
      if (t < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  const sync = (forcePaused = paused) => {
    const h = hold.current
    ramp(forcePaused || h.hover || h.focus || h.touch ? 0 : 1)
  }

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const togglePaused = () => {
    const next = !paused
    setPaused(next)
    sync(next)
  }

  return (
    <section id={SECTION_IDS.reviews} aria-labelledby="reviews-title" className="scroll-mt-20">
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeader id="reviews-title" title={reviews.title} lead={reviews.lead} />
          <button
            type="button"
            onClick={togglePaused}
            aria-pressed={paused}
            className="marquee-control inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line-strong bg-surface px-4 text-sm text-ink transition-[scale,background-color] duration-(--dur-fast) ease-soft hover:bg-sunken active:scale-[0.98] md:self-auto"
          >
            {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
            {paused ? reviews.play : reviews.pause}
          </button>
        </div>
      </Container>

      <div
        role="region"
        aria-label={reviews.regionLabel}
        className="marquee-viewport mt-10 md:mt-14"
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return
          hold.current.hover = true
          sync()
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== 'mouse') return
          hold.current.hover = false
          sync()
        }}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse') return
          hold.current.touch = true
          sync()
        }}
        onPointerUp={() => {
          if (!hold.current.touch) return
          hold.current.touch = false
          sync()
        }}
        onPointerCancel={() => {
          if (!hold.current.touch) return
          hold.current.touch = false
          sync()
        }}
        onFocus={() => {
          hold.current.focus = true
          sync()
        }}
        onBlur={(e) => {
          if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
          hold.current.focus = false
          sync()
        }}
      >
        <div ref={trackRef} className="marquee-track">
          <ReviewList />
          {/* The copy that makes the loop seamless: hidden from assistive tech and from Tab. */}
          <ReviewList copy />
        </div>
      </div>

      {anySample && (
        <Container>
          <p className="mt-6 text-sm text-ink-3">{reviews.sampleNote}</p>
        </Container>
      )}
    </section>
  )
}

function ReviewList({ copy = false }: { copy?: boolean }) {
  return (
    <ul
      className={copy ? 'marquee-copy flex gap-4 pr-4' : 'flex gap-4 pr-4'}
      aria-hidden={copy || undefined}
      inert={copy || undefined}
    >
      {reviews.items.map((r, i) => (
        <li key={r.name} className="flex">
          <ReviewCard review={r} wash={reviewWashes[i % reviewWashes.length]} />
        </li>
      ))}
    </ul>
  )
}

function ReviewCard({ review, wash }: { review: Review; wash: TileWash }) {
  const initials = review.name
    .split(/[\s&]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
  return (
    <BentoTile
      as="figure"
      padding="lg"
      wash={wash}
      className="lift flex w-[18.5rem] flex-col justify-between gap-8 md:w-[22rem]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <Quote aria-hidden className="size-6 text-olive-500" strokeWidth={1.5} />
          {review.sample && <Stamp tone="sand">{reviews.sampleTag}</Stamp>}
        </div>
        <blockquote className="mt-4 font-display text-lg leading-snug text-ink md:text-xl">{review.quote}</blockquote>
      </div>
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full bg-olive-50 font-mono text-xs text-olive-700"
        >
          {initials}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-base text-ink">{review.name}</span>
          <span className="text-sm text-ink-2">
            {review.trip} · {review.plan} plan
          </span>
        </span>
      </figcaption>
    </BentoTile>
  )
}
