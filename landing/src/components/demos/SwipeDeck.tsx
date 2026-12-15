import { Clock, Heart, RotateCcw, X } from 'lucide-react'
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { play } from '../../content/copy'
import { photos } from '../../content/photos'
import { cn } from '../../lib/cn'
import { useReducedMotion } from '../../lib/useReducedMotion'
import { Tag } from '../Chip'
import { IconCircle } from '../fragments/icons'
import { pressable } from './ui'

const cards = play.swipe.cards
type Choice = 'keep' | 'skip'

/** Distance (px) or flick speed (px/ms) that commits a swipe (Emil: velocity beats distance). */
const SWIPE_DISTANCE = 90
const SWIPE_VELOCITY = 0.11
const FLY_MS = 280

/**
 * Swipe to plan, for real: drag the top card left or right (it follows the pointer 1:1 and tilts),
 * or use Skip / Keep, or the arrow keys when the deck has focus. A flick is enough. Releasing
 * short of the threshold springs the card back. The keep heart stays the view's single clay accent.
 */
export function SwipeDeck({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0)
  const [kept, setKept] = useState<string[]>([])
  const [announce, setAnnounce] = useState('')
  const reduced = useReducedMotion()
  const cardRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number; x0: number; t0: number; dx: number } | null>(null)
  const flying = useRef(false)
  const [dx, setDx] = useState(0)
  const [dragging, setDragging] = useState(false)

  const done = index >= cards.length

  const commit = useCallback(
    (choice: Choice) => {
      if (flying.current || index >= cards.length) return
      flying.current = true
      const card = cards[index]
      const el = cardRef.current
      const finish = () => {
        flying.current = false
        setDx(0)
        if (choice === 'keep') setKept((k) => [...k, card.title])
        setAnnounce(choice === 'keep' ? play.swipe.kept(card.title) : play.swipe.skipped(card.title))
        setIndex((i) => i + 1)
      }
      if (!el) return finish()
      const dir = choice === 'keep' ? 1 : -1
      // Fly out with WAAPI from wherever the card is now (it may be mid-drag).
      const from = getComputedStyle(el).transform
      const anim = el.animate(
        reduced
          ? [{ opacity: 1 }, { opacity: 0 }]
          : [
              { transform: from === 'none' ? 'none' : from, opacity: 1 },
              { transform: `translateX(${dir * 140}%) rotate(${dir * 18}deg)`, opacity: 0 },
            ],
        { duration: reduced ? 150 : FLY_MS, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' },
      )
      // Finish once, on the animation's end or a timer, whichever comes first (a page that
      // isn't painting never fires `finish`, and the deck must not get stuck).
      let settled = false
      const settle = () => {
        if (settled) return
        settled = true
        anim.cancel()
        finish()
      }
      anim.onfinish = settle
      window.setTimeout(settle, (reduced ? 150 : FLY_MS) + 80)
    },
    [index, reduced],
  )

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // One pointer at a time (multi-touch protection).
    if (drag.current || flying.current || e.button !== 0) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // synthetic pointer: no capture
    }
    drag.current = { id: e.pointerId, x0: e.clientX, t0: performance.now(), dx: 0 }
    setDragging(true)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    d.dx = e.clientX - d.x0
    setDx(d.dx)
  }
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    setDragging(false)
    const velocity = Math.abs(d.dx) / Math.max(1, performance.now() - d.t0)
    if (Math.abs(d.dx) >= SWIPE_DISTANCE || (velocity > SWIPE_VELOCITY && Math.abs(d.dx) > 12)) {
      commit(d.dx > 0 ? 'keep' : 'skip')
    } else {
      setDx(0) // springs back (transition below)
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      commit('keep')
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      commit('skip')
    }
  }

  const restart = () => {
    setIndex(0)
    setKept([])
    setAnnounce('')
  }

  const lean = Math.max(-1, Math.min(1, dx / SWIPE_DISTANCE))

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        tabIndex={done ? -1 : 0}
        onKeyDown={onKeyDown}
        aria-roledescription="card deck"
        aria-label={done ? undefined : `${cards[index].title}. ${play.swipe.hint}`}
        className={cn(
          'relative w-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-500',
          compact ? 'max-w-[13rem]' : 'max-w-[15rem]',
        )}
      >
        {/* The two cards behind */}
        <div
          aria-hidden
          className={cn(
            'absolute inset-x-3 top-2 bottom-0 translate-y-2 rotate-[4deg] rounded-lg border border-line bg-sunken transition-opacity duration-(--dur-base)',
            index >= cards.length - 2 && 'opacity-0',
          )}
        />
        <div
          aria-hidden
          className={cn(
            'absolute inset-x-2 top-1 bottom-0 translate-y-1 -rotate-[3deg] rounded-lg border border-line bg-surface transition-[opacity,rotate] duration-(--dur-slow) ease-soft',
            index >= cards.length - 1 && 'opacity-0',
            Math.abs(lean) > 0.2 && 'rotate-0',
          )}
        />

        {done ? (
          <div className="swap-in relative flex aspect-[16/14] flex-col items-center justify-center gap-2 rounded-lg border border-line bg-surface p-4 text-center">
            <span className="stamp-in grid size-10 place-items-center rounded-full bg-clay text-white [--d:120ms]">
              <Heart aria-hidden className="size-[18px]" strokeWidth={1.75} fill="currentColor" />
            </span>
            <p className="text-sm font-medium text-ink">{play.swipe.doneTitle(kept.length)}</p>
            <p className="text-xs text-ink-3">{play.swipe.doneBody}</p>
          </div>
        ) : (
          <div
            key={index}
            ref={cardRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="swap-in relative touch-pan-y overflow-hidden rounded-lg border border-line bg-surface select-none active:cursor-grabbing md:cursor-grab"
            style={{
              transform: dx ? `translateX(${dx}px) rotate(${dx / 16}deg)` : undefined,
              transition: dragging ? 'none' : 'transform 320ms cubic-bezier(0.23, 1, 0.32, 1)',
            }}
          >
            <CardFace card={cards[index]} compact={compact} />
            {/* Keep / Skip stamps fade in with the lean */}
            <span
              aria-hidden
              className="stamp pointer-events-none absolute top-3 left-3 -rotate-12 border-olive-600 bg-surface text-olive-600"
              style={{ opacity: Math.max(0, lean) }}
            >
              {play.swipe.keepStamp}
            </span>
            <span
              aria-hidden
              className="stamp pointer-events-none absolute top-3 right-3 rotate-12 border-ink-2 bg-surface text-ink-2"
              style={{ opacity: Math.max(0, -lean) }}
            >
              {play.swipe.skipStamp}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 pt-1">
        {done ? (
          <button
            type="button"
            onClick={restart}
            className={cn(
              'inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-semibold text-ink hover:bg-sunken',
              pressable,
            )}
          >
            <RotateCcw aria-hidden className="size-4" strokeWidth={1.75} />
            {play.swipe.restart}
          </button>
        ) : (
          <>
            <button
              type="button"
              aria-label={`${play.swipe.skipStamp}: ${cards[index].title}`}
              onClick={() => commit('skip')}
              className={cn(
                "relative grid size-10 place-items-center rounded-full border border-line-strong bg-surface text-ink-2 before:absolute before:-inset-1 before:content-[''] hover:text-ink",
                pressable,
              )}
            >
              <X aria-hidden className="size-[18px]" strokeWidth={1.75} />
            </button>
            <span className="min-w-12 text-center font-mono text-xs text-ink-3 tabular-nums">
              {play.swipe.count(index + 1, cards.length)}
            </span>
            <button
              type="button"
              aria-label={`${play.swipe.keepStamp}: ${cards[index].title}`}
              onClick={() => commit('keep')}
              className={cn(
                "relative grid size-10 place-items-center rounded-full bg-clay text-white before:absolute before:-inset-1 before:content-[''] hover:brightness-95",
                pressable,
              )}
            >
              <Heart aria-hidden className="size-[18px]" strokeWidth={1.75} fill="currentColor" />
            </button>
          </>
        )}
      </div>
      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  )
}

function CardFace({ card, compact }: { card: (typeof cards)[number]; compact: boolean }) {
  const photo = card.photo ? photos[card.photo] : null
  return (
    <>
      {photo ? (
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes="240px"
          alt=""
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="aspect-[16/10] w-full object-cover saturate-[0.85] sepia-[0.08]"
        />
      ) : (
        // No photo yet for this activity: a paper panel with its icon, like a ticket stub.
        <div aria-hidden className="paper-grain grid aspect-[16/10] w-full place-items-center bg-sunken">
          <span className="scale-150">
            <IconCircle name={card.icon} />
          </span>
        </div>
      )}
      <div className={cn('flex flex-col gap-1.5', compact ? 'p-2.5' : 'p-3')}>
        <p className="text-sm font-medium text-ink">{card.title}</p>
        <span className="flex items-center gap-1 text-xs text-ink-3">
          <Clock aria-hidden className="size-3.5" strokeWidth={1.5} />
          {card.meta}
        </span>
        <Tag className="self-start">{card.tag}</Tag>
      </div>
    </>
  )
}
