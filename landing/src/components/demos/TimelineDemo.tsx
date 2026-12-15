import { Check } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { demo, play } from '../../content/copy'
import { cn } from '../../lib/cn'
import { RouteLine } from '../RouteLine'

/**
 * Features tile D, interactive: pick a date and that day's timeline swaps in (stops cascade, the
 * route draws again); tap a stop to mark it done. A small counter tracks the day.
 */
export function TimelineDemo() {
  const [day, setDay] = useState(0)
  const [done, setDone] = useState<Record<string, boolean>>({})
  const items = play.timeline.byDay[day]
  const doneCount = items.filter((it) => done[`${day}-${it.title}`]).length

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div
          role="group"
          aria-label={play.itinerary.pickDay}
          className="-mx-1 flex gap-1.5 overflow-x-auto px-1 py-1 [scrollbar-width:none]"
        >
          {demo.timeline.days.map((d, i) => (
            <button
              key={d}
              type="button"
              aria-pressed={i === day}
              onClick={() => setDay(i)}
              className={cn(
                'relative inline-flex h-7 shrink-0 items-center rounded-full border px-2.5 font-mono text-xs tabular-nums',
                "before:absolute before:-inset-y-2 before:inset-x-0 before:content-['']",
                'transition-[background-color,border-color,color,scale] duration-(--dur-fast) ease-soft active:scale-[0.97] motion-reduce:active:scale-100',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500',
                i === day
                  ? 'border-olive-600 bg-olive-600 text-white'
                  : 'border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink',
              )}
            >
              {d}
            </button>
          ))}
        </div>
        <span aria-live="polite" className="hidden shrink-0 font-mono text-xs text-ink-3 tabular-nums sm:block">
          {play.timeline.progress(doneCount, items.length)}
        </span>
      </div>
      <ol key={day} className="relative grid gap-3 lg:grid-cols-4 lg:gap-4">
        <RouteLine className="rv-draw-x absolute top-[5px] right-0 left-1 hidden [--d:240ms] lg:block" />
        <RouteLine
          orientation="vertical"
          className="rv-draw-y absolute top-2 bottom-2 left-[5px] [--d:240ms] lg:hidden"
        />
        {items.map((it, i) => {
          const key = `${day}-${it.title}`
          const isDone = !!done[key]
          return (
            <li key={key} className="swap-in" style={{ '--d': `${i * 60}ms` } as CSSProperties}>
              <button
                type="button"
                aria-pressed={isDone}
                title={play.timeline.markDone(it.title)}
                onClick={() => setDone((s) => ({ ...s, [key]: !isDone }))}
                className="group/stop relative flex w-full gap-3 rounded-sm pl-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500 lg:flex-col lg:gap-1.5 lg:pt-6 lg:pl-0"
              >
                <span
                  aria-hidden
                  className={cn(
                    'absolute top-1 left-0 grid size-3 place-items-center rounded-full border-2 border-olive-600 transition-[background-color,scale] duration-(--dur-base) ease-soft lg:top-0',
                    isDone ? 'scale-[1.35] bg-olive-600' : 'bg-surface group-hover/stop:bg-olive-100',
                  )}
                >
                  {isDone && <Check className="stamp-in size-2 text-white" strokeWidth={4} />}
                </span>
                <span className="w-16 shrink-0 font-mono text-xs text-ink-2 tabular-nums lg:w-auto">{it.time}</span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      'block text-sm leading-snug font-medium transition-colors duration-(--dur-base)',
                      isDone ? 'text-ink-3 line-through decoration-olive-500' : 'text-ink',
                    )}
                  >
                    {it.title}
                  </span>
                  <span className="block text-xs text-ink-3">{it.meta}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
