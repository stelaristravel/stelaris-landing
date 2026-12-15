import { useState, type CSSProperties } from 'react'
import { demo, play } from '../../content/copy'
import { cn } from '../../lib/cn'
import { Stamp } from '../Stamp'
import { RouteLine } from '../RouteLine'
import { IconCircle } from '../fragments/icons'
import { MiniMap } from '../fragments/MiniMap'
import { Segmented } from './ui'

type View = 'list' | 'map'

/**
 * Features tile A, interactive: pick a day and the map redraws that day's route from the hotel;
 * hover or focus a stop to find its pin; switch the right pane between the map and the day's
 * stops in order with the time between them ("List or map").
 */
export function ItineraryDemo() {
  const days = demo.itinerary.days.slice(0, 3)
  const [day, setDay] = useState(1)
  const [view, setView] = useState<View>('map')
  const [active, setActive] = useState<number | null>(null)
  const current = days[day]
  const pins = play.itinerary.pins[day]
  const stamp = play.itinerary.stamp(current.day, pins.length)

  const choose = (i: number) => {
    setDay(i)
    setActive(null)
  }

  return (
    <div className="grid flex-1 gap-4 sm:grid-cols-2">
      <ol aria-label={play.itinerary.pickDay} className="relative flex flex-col gap-4">
        <RouteLine orientation="vertical" className="rv-draw-y absolute top-3 bottom-6 left-[11px] [--d:200ms]" />
        {days.map((d, i) => {
          const on = i === day
          return (
            <li key={d.day} className="relative pl-9">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => choose(i)}
                className={cn(
                  'group/day relative -my-1 flex min-h-8 items-center rounded-sm pr-2 text-left text-xs font-medium',
                  "before:absolute before:-inset-y-2 before:-left-9 before:right-0 before:content-['']",
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500',
                )}
              >
                <span
                  className={cn(
                    'absolute top-1/2 -left-9 grid size-6 -translate-y-1/2 place-items-center rounded-full font-mono text-xs font-medium tabular-nums transition-[background-color,color,scale] duration-(--dur-base) ease-soft',
                    on
                      ? 'scale-110 bg-olive-600 text-white'
                      : 'border border-olive-600 bg-surface text-olive-600 group-hover/day:bg-olive-50',
                  )}
                >
                  {i + 1}
                </span>
                <span className={on ? 'text-ink' : 'text-ink-2 group-hover/day:text-ink'}>
                  {d.day} <span className="text-ink-3">· {d.date}</span>
                </span>
              </button>
              <div className="mt-2 flex flex-col gap-2">
                {d.items.map((it, j) => (
                  <button
                    key={it.title}
                    type="button"
                    onClick={() => {
                      if (!on) choose(i)
                      setActive(j)
                    }}
                    onPointerEnter={() => on && setActive(j)}
                    onPointerLeave={() => on && setActive(null)}
                    onFocus={() => on && setActive(j)}
                    onBlur={() => setActive(null)}
                    className={cn(
                      'flex items-center gap-2.5 rounded-md border p-2.5 text-left',
                      'transition-[border-color,opacity,translate] duration-(--dur-base) ease-soft',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500',
                      on ? 'border-line-strong bg-surface' : 'border-line bg-paper hover:border-line-strong',
                      on && active === j && 'translate-x-1 border-olive-600',
                    )}
                  >
                    <span className="shrink-0 lg:max-xl:hidden">
                      <IconCircle name={it.icon} size="sm" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm leading-tight font-medium text-ink">{it.title}</span>
                      <span className="mt-0.5 block truncate text-xs leading-tight text-ink-3">
                        <span className="font-mono text-ink-2 tabular-nums">{it.time}</span> · {it.meta}
                      </span>
                    </span>
                    {on && (
                      <span
                        aria-hidden
                        className={cn(
                          'grid size-5 shrink-0 place-items-center rounded-full font-mono text-[0.625rem] text-white tabular-nums transition-colors duration-(--dur-base)',
                          active === j ? 'bg-olive-600' : 'bg-ink',
                        )}
                      >
                        {j + 1}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </li>
          )
        })}
      </ol>

      <div className="flex flex-col gap-3">
        <Segmented
          label={play.itinerary.viewLabel}
          value={view}
          onChange={setView}
          options={[
            { value: 'list', label: demo.itinerary.tabs[0] },
            { value: 'map', label: demo.itinerary.tabs[1] },
          ]}
        />
        <div
          aria-live="polite"
          className="relative aspect-[4/5] flex-1 overflow-hidden rounded-md border border-line bg-surface sm:aspect-auto sm:min-h-56"
        >
          {view === 'map' ? (
            <MiniMap
              label={play.itinerary.mapLabel(current.day, pins.length)}
              pins={pins}
              start={play.itinerary.hotel}
              active={active}
              routeKey={day}
              className="absolute inset-0"
            />
          ) : (
            <DayList key={day} day={day} />
          )}
          <Stamp
            key={`${day}-${view}`}
            tone="olive"
            className="stamp-in absolute bottom-3 left-3 bg-surface [--d:200ms]"
          >
            {stamp}
          </Stamp>
        </div>
      </div>
    </div>
  )
}

/** The selected day's stops in order, from the hotel, with the time between them. */
function DayList({ day }: { day: number }) {
  const d = demo.itinerary.days[day]
  const legs = play.itinerary.legs[day]
  return (
    <div className="flex h-full flex-col gap-1 p-3 pb-12">
      <p className="text-xs text-ink-3">{play.itinerary.orderNote}</p>
      <ol className="mt-2 flex flex-col">
        <li className="swap-in flex items-center gap-2 text-sm font-medium text-ink">
          <span className="grid size-5 place-items-center rounded-[5px] bg-olive-600" aria-hidden>
            <span className="size-1.5 rounded-full bg-white" />
          </span>
          {play.itinerary.hotelLabel}
        </li>
        {d.items.map((it, i) => (
          <li key={it.title} className="swap-in" style={{ '--d': `${(i + 1) * 70}ms` } as CSSProperties}>
            <span className="my-1 ml-2.5 flex items-center gap-2 border-l border-dashed border-olive-500 py-1.5 pl-4 font-mono text-[0.6875rem] text-ink-3">
              {legs[i]}
            </span>
            <span className="flex items-center gap-2 text-sm text-ink">
              <span
                className="grid size-5 place-items-center rounded-full bg-ink font-mono text-[0.625rem] text-white"
                aria-hidden
              >
                {i + 1}
              </span>
              <span className="min-w-0 truncate font-medium">{it.title}</span>
              <span className="ml-auto font-mono text-xs text-ink-2 tabular-nums">{it.time}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
