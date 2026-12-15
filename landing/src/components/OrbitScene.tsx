import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { demo, hero } from '../content/copy'
import { photos } from '../content/photos'
import { IconCircle } from './fragments/icons'
import { ItineraryScreen } from './fragments/Itinerary'
import { PhoneFrame } from './PhoneFrame'

/**
 * Hero orbit (v1.1, inspired by the "orbit cards" hero): the itinerary phone stands in the middle and
 * a tilted ring of curved trip cards turns slowly around it: flights, documents, bookings, photos and
 * stamps, all taken from the demo data. Cards behind the phone show their plain back, so the ring
 * reads as one band of paper wrapped around the screen.
 *
 * How the curve works: each card is cut into thin vertical strips placed on a cylinder (radius R),
 * so it bends with the ring. Every strip has two faces with backface-visibility: hidden, the card
 * slice in front and a plain tile behind, so no JavaScript is needed to know which side faces you.
 * The turn is one CSS animation on the ring (compositor only); it pauses off screen.
 *
 * The ring is decorative, so it is added once the page is idle: the first paint and the waitlist
 * form never wait for ~120 3D elements. The phone is there from the first paint.
 *
 * The whole stage is drawn at 1000×560 and scaled to the column (never below 0.6: on phones the ring
 * runs off both edges instead of shrinking to nothing). Decorative: announced as one image.
 */

const R = 340
// 7° strips: still reads as a smooth curve at this radius, with about half the elements of 5°.
const MAX_STEP = 7
const STAGE_W = 1000
const STAGE_H = 560
const RAD = Math.PI / 180

type Base = { phi: number; arc: number; y: number; h: number }
type Panel = Base &
  (
    | { kind: 'row'; icon: string; title: string; meta: string; mono?: boolean }
    | { kind: 'photo'; photo: keyof typeof photos; pos?: string }
    | { kind: 'stamp'; text: string }
    | { kind: 'plain' }
  )

const [arrival, sunset] = demo.itinerary.days[0].items
const [boat, lunch] = demo.itinerary.days[1].items
const [passport, boarding, , insurance] = demo.wallet.docs

/** [angle on the ring, arc width, height offset, card height] + content. */
const PANELS: Panel[] = [
  {
    phi: -18,
    arc: 36,
    y: -38,
    h: 76,
    kind: 'row',
    icon: arrival.icon,
    title: arrival.title,
    meta: `${arrival.time} · ${arrival.meta}`,
    mono: true,
  },
  {
    phi: -2,
    arc: 28,
    y: 92,
    h: 66,
    kind: 'row',
    icon: passport.kind,
    title: passport.title,
    meta: passport.code,
    mono: true,
  },
  { phi: 44, arc: 36, y: 34, h: 70, kind: 'row', icon: boat.icon, title: boat.title, meta: boat.meta },
  { phi: -44, arc: 28, y: 80, h: 88, kind: 'photo', photo: 'santorini', pos: '50% 40%' },
  { phi: 42, arc: 26, y: 146, h: 72, kind: 'photo', photo: 'sailboat', pos: '50% 60%' },
  { phi: 18, arc: 22, y: -64, h: 46, kind: 'stamp', text: demo.itinerary.mapStamp },
  {
    phi: -102,
    arc: 28,
    y: -30,
    h: 78,
    kind: 'row',
    icon: boarding.kind,
    title: boarding.title,
    meta: boarding.code,
    mono: true,
  },
  { phi: 110, arc: 24, y: -24, h: 84, kind: 'stamp', text: hero.postcard.stamp },
  { phi: -104, arc: 20, y: 86, h: 70, kind: 'photo', photo: 'sailboat', pos: '50% 50%' },
  { phi: -128, arc: 16, y: 70, h: 74, kind: 'plain' },
  { phi: 118, arc: 34, y: 116, h: 66, kind: 'row', icon: lunch.icon, title: lunch.title, meta: lunch.meta },
  { phi: 150, arc: 32, y: -32, h: 80, kind: 'row', icon: insurance.kind, title: insurance.title, meta: insurance.meta },
  { phi: 178, arc: 24, y: 68, h: 82, kind: 'photo', photo: 'santorini', pos: '50% 70%' },
  { phi: -150, arc: 28, y: -24, h: 76, kind: 'row', icon: sunset.icon, title: sunset.title, meta: sunset.time },
  { phi: -176, arc: 18, y: 148, h: 48, kind: 'plain' },
]

/** Smallest photo in the srcset: the ring cards are tiny. */
const thumb = (key: keyof typeof photos) => photos[key].srcSet.split(' ')[0]

function CardFace({ p, w }: { p: Panel; w: number }) {
  const box: CSSProperties = { width: w, height: p.h }
  switch (p.kind) {
    case 'row':
      return (
        <div className="orbit-card flex items-center gap-3 px-4" style={box}>
          <IconCircle name={p.icon} />
          <div className="min-w-0">
            <p className="truncate text-[15px] leading-5 font-medium text-ink">{p.title}</p>
            <p className={p.mono ? 'font-mono text-xs text-ink-3' : 'text-xs text-ink-3'}>{p.meta}</p>
          </div>
        </div>
      )
    case 'photo':
      return (
        <div className="orbit-card p-[5px]" style={box}>
          <div
            className="size-full rounded-[9px] bg-sunken bg-cover saturate-[0.85] sepia-[0.08]"
            style={{ backgroundImage: `url(${thumb(p.photo)})`, backgroundPosition: p.pos }}
          />
        </div>
      )
    case 'stamp':
      return (
        <div className="orbit-card grid place-items-center" style={box}>
          <span className="stamp text-olive-600">{p.text}</span>
        </div>
      )
    default:
      return <div className="orbit-card bg-olive-50" style={box} />
  }
}

/** One card, cut into strips around the cylinder. */
function RingCard({ p }: { p: Panel }) {
  const n = Math.ceil(p.arc / MAX_STEP)
  const d = p.arc / n
  const w = R * p.arc * RAD
  const slice = w / n
  // A hair wider than the slice so neighbouring strips never show a seam.
  const chord = 2 * R * Math.sin((d * RAD) / 2) + 1.2
  const z = R * Math.cos((d * RAD) / 2)
  const strips: ReactNode[] = []
  for (let i = 0; i < n; i++) {
    const a = p.phi - p.arc / 2 + d * (i + 0.5)
    strips.push(
      <div
        key={i}
        className="orbit-strip"
        style={{
          width: chord,
          height: p.h,
          left: -chord / 2,
          top: p.y - p.h / 2,
          transform: `rotateY(${a.toFixed(3)}deg) translateZ(${z.toFixed(2)}px)`,
        }}
      >
        <div className="orbit-face">
          <div className="absolute top-0" style={{ left: -(i * slice) - (chord - slice) / 2 }}>
            <CardFace p={p} w={w} />
          </div>
        </div>
        {/* Back of the card: seen through the ring when it turns behind the phone. */}
        <div className="orbit-face orbit-back" data-edge={i === 0 ? 'start' : i === n - 1 ? 'end' : undefined} />
      </div>,
    )
  }
  return <>{strips}</>
}

export function OrbitScene({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [ring, setRing] = useState(false)

  useEffect(() => {
    if (import.meta.env.VITE_NO_ORBIT) return
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => setRing(true), { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const t = setTimeout(() => setRing(true), 600)
    return () => clearTimeout(t)
  }, [])

  // Fit the stage to the column, and pause the turn while the hero is off screen.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const s = Math.min(1, Math.max(0.6, entry.contentRect.width / STAGE_W))
      el.style.setProperty('--orbit-s', s.toFixed(4))
    })
    ro.observe(el)
    let io: IntersectionObserver | undefined
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(([entry]) => {
        el.dataset.paused = entry.isIntersecting ? 'false' : 'true'
      })
      io.observe(el)
    }
    return () => {
      ro.disconnect()
      io?.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} role="img" aria-label={hero.orbitLabel} className={`orbit ${className ?? ''}`}>
      <div className="orbit-stage" aria-hidden style={{ width: STAGE_W, height: STAGE_H }}>
        <div className="orbit-world">
          <div className="orbit-phone">
            <PhoneFrame label={demo.phoneLabel} width={268}>
              <ItineraryScreen />
            </PhoneFrame>
          </div>
          {ring && (
            <div className="orbit-ring">
              <div className="orbit-tilt">
                <div
                  className="orbit-path"
                  style={{ width: 2 * (R + 4), height: 2 * (R + 4), left: -(R + 4), top: -(R + 4) }}
                />
                <div className="orbit-spin">
                  {PANELS.map((p) => (
                    <RingCard key={`${p.phi}`} p={p} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
