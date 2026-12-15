import { useId } from 'react'
import { cn } from '../../lib/cn'

/**
 * Stylized flat map (BRAND.md §9): paper background, hairline streets, olive route, ink pins.
 * A generic town plan, not a real place: no live map in the prototype.
 * Drawn portrait and rendered with `slice`, so it can fill any box; the pins stay in the safe
 * center (x 60–180) when the sides are cropped.
 */
type Point = { x: number; y: number }

const DEFAULT_PINS: Point[] = [
  { x: 78, y: 262 },
  { x: 104, y: 178 },
  { x: 166, y: 132 },
  { x: 132, y: 62 },
]

/**
 * `pins` are the day's stops in order; `start` (optional) is the hotel the route leaves from.
 * When `routeKey` changes the route draws itself again (a solid mask path animates its dash offset,
 * so the visible dashed line keeps its pattern) and the pins pop in one after another.
 * `active` highlights one pin (the item hovered or focused in the list).
 */
export function MiniMap({
  className,
  label,
  pins = DEFAULT_PINS,
  start,
  active = null,
  routeKey,
}: {
  className?: string
  label: string
  pins?: ReadonlyArray<Point>
  start?: Point
  active?: number | null
  routeKey?: string | number
}) {
  const maskId = 'route-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const points = start ? [start, ...pins] : pins
  const d = `M${points.map((p) => `${p.x} ${p.y}`).join(' L')}`
  return (
    <svg
      viewBox="0 0 240 330"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className={cn('block size-full', className)}
    >
      <rect width="240" height="330" className="fill-surface" />
      {/* water along the left edge */}
      <path d="M0 0h34c-14 60 10 110-4 170s-10 110 4 160H0z" className="fill-sunken" />
      {/* parks */}
      <rect x="150" y="196" width="70" height="52" rx="6" className="fill-olive-50 stroke-olive-100" />
      <rect x="56" y="96" width="46" height="40" rx="6" className="fill-olive-50 stroke-olive-100" />
      {/* main streets */}
      <path
        d="M30 214 240 168M34 112 240 92M120 0l-14 330M200 0l-6 330"
        className="stroke-line-strong"
        strokeWidth="1.5"
        fill="none"
      />
      {/* side streets */}
      <path
        d="M32 40l208 12M30 300l210-30M60 0l10 330M160 0l-8 196M106 250l88-6"
        className="stroke-line"
        strokeWidth="1"
        fill="none"
      />
      <g key={routeKey}>
        <mask id={maskId}>
          <path
            d={d}
            pathLength={1}
            className="route-draw"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </mask>
        {/* route */}
        <path
          d={d}
          mask={`url(#${maskId})`}
          className="stroke-olive-600"
          strokeWidth="2"
          strokeDasharray="4 5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {start && (
          <g transform={`translate(${start.x} ${start.y})`}>
            <rect
              x="-9"
              y="-9"
              width="18"
              height="18"
              rx="4"
              className="fill-olive-600 stroke-surface"
              strokeWidth="2"
            />
            <path d="M-4 3v-5l4-3 4 3v5z" className="fill-white" />
          </g>
        )}
        {pins.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <g className="pin-pop" style={{ animationDelay: `${300 + i * 140}ms` }}>
              <circle
                r={active === i ? 14 : 11}
                className={cn(
                  'stroke-surface transition-[r] duration-(--dur-base) ease-soft',
                  active === i ? 'fill-olive-600' : 'fill-ink',
                )}
                strokeWidth="2"
              />
              <text
                y="4"
                textAnchor="middle"
                className="fill-white font-mono"
                style={{ fontSize: 11, fontWeight: 500 }}
              >
                {i + 1}
              </text>
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}
