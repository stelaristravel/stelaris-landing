import { demo } from '../../content/copy'
import { cn } from '../../lib/cn'
import { RouteLine } from '../RouteLine'

/**
 * Trip timeline for one day (Features tile D): date chips, then stops joined by the dashed route.
 * Vertical on small tiles, horizontal from lg.
 */
export function TimelineStrip() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-1.5 overflow-hidden">
        {demo.timeline.days.map((d, i) => (
          <span
            key={d}
            className={cn(
              'inline-flex h-7 shrink-0 items-center rounded-full border px-2.5 font-mono text-xs tabular-nums',
              i === 0 ? 'border-olive-600 bg-olive-600 text-white' : 'border-line bg-surface text-ink-2',
            )}
          >
            {d}
          </span>
        ))}
      </div>
      <ol className="relative grid gap-3 lg:grid-cols-4 lg:gap-4">
        <RouteLine className="absolute top-[5px] right-0 left-1 hidden lg:block" />
        <RouteLine orientation="vertical" className="absolute top-2 bottom-2 left-[5px] lg:hidden" />
        {demo.timeline.items.map((it, i) => (
          <li key={it.title} className="relative flex gap-3 pl-6 lg:flex-col lg:gap-1.5 lg:pt-6 lg:pl-0">
            <span
              className={cn(
                'absolute top-1 left-0 size-3 rounded-full border-2 lg:top-0',
                i === 0 ? 'border-olive-600 bg-olive-600' : 'border-olive-600 bg-surface',
              )}
            />
            <span className="w-16 shrink-0 font-mono text-xs text-ink-2 tabular-nums lg:w-auto">{it.time}</span>
            <span className="min-w-0">
              <span className="block text-sm leading-snug font-medium text-ink">{it.title}</span>
              <span className="block text-xs text-ink-3">{it.meta}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
