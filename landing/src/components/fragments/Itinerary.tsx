import { demo } from '../../content/copy'
import { cn } from '../../lib/cn'
import { RouteLine } from '../RouteLine'
import { IconCircle } from './icons'

type Day = (typeof demo.itinerary.days)[number]

/**
 * Day-by-day itinerary list: day markers joined by the dashed route line (BRAND.md §3.2).
 * Used inside the hero phone and the Features "itinerary" tile.
 */
export function ItineraryList({
  days = demo.itinerary.days,
  dense = false,
  className,
}: {
  days?: ReadonlyArray<Day>
  dense?: boolean
  className?: string
}) {
  return (
    <ol className={cn('relative flex flex-col', dense ? 'gap-3' : 'gap-4', className)}>
      <RouteLine orientation="vertical" className="rv-draw-y absolute top-3 bottom-6 left-[11px] [--d:200ms]" />
      {days.map((d, i) => (
        <li key={d.day} className="relative pl-9">
          <span className="absolute top-0 left-0 grid size-6 place-items-center rounded-full bg-olive-600 font-mono text-xs font-medium text-white tabular-nums">
            {i + 1}
          </span>
          <p className="pt-0.5 text-xs font-medium text-ink-2">
            {d.day} <span className="text-ink-3">· {d.date}</span>
          </p>
          <div className={cn('mt-2 flex flex-col', dense ? 'gap-1.5' : 'gap-2')}>
            {d.items.map((it) => (
              <div
                key={it.title}
                className={cn(
                  'flex items-center gap-2.5 rounded-md border border-line bg-surface',
                  dense ? 'px-2.5 py-2' : 'p-2.5',
                )}
              >
                {/* Icons step aside at 1024–1279px, where the tile is narrowest. */}
                {!dense && (
                  <span className="shrink-0 lg:max-xl:hidden">
                    <IconCircle name={it.icon} size="sm" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm leading-tight font-medium text-ink">{it.title}</p>
                  <p className="mt-0.5 truncate text-xs leading-tight text-ink-3">
                    <span className="font-mono text-ink-2 tabular-nums">{it.time}</span> · {it.meta}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Segmented control look-alike: Itinerary / Map (BRAND.md §8). */
export function SegmentedPreview({ active = 0 }: { active?: number }) {
  return (
    <div className="flex rounded-full bg-sunken p-1 text-xs font-medium">
      {demo.itinerary.tabs.map((t, i) => (
        <span
          key={t}
          className={cn(
            'flex-1 rounded-full py-1.5 text-center',
            i === active ? 'border border-line bg-surface text-ink' : 'text-ink-3',
          )}
        >
          {t}
        </span>
      ))}
    </div>
  )
}

/** The full itinerary screen shown in the hero phone. */
export function ItineraryScreen() {
  return (
    <div className="flex h-full flex-col gap-3 px-4 pt-1">
      <div>
        <p className="text-xs text-ink-3">
          {demo.trip.place} · {demo.trip.dates.replace(', 2027', '')}
        </p>
        <p className="font-display text-[1.375rem] leading-tight font-[450] tracking-(--tracking-heading) text-ink">
          {demo.itinerary.title}
        </p>
      </div>
      <SegmentedPreview />
      <ItineraryList days={demo.itinerary.days.slice(0, 3)} dense />
    </div>
  )
}
