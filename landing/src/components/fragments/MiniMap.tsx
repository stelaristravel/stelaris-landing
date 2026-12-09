import { cn } from '../../lib/cn'

/**
 * Stylized flat map (BRAND.md §9): paper background, hairline streets, olive route, ink pins.
 * A generic town plan, not a real place: no live map in the prototype.
 * Drawn portrait and rendered with `slice`, so it can fill any box; the pins stay in the safe
 * center (x 60–180) when the sides are cropped.
 */
export function MiniMap({ className, label }: { className?: string; label: string }) {
  const pins = [
    { x: 78, y: 262 },
    { x: 104, y: 178 },
    { x: 166, y: 132 },
    { x: 132, y: 62 },
  ]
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
      {/* route */}
      <path
        d={`M${pins.map((p) => `${p.x} ${p.y}`).join(' L')}`}
        className="stroke-olive-600"
        strokeWidth="2"
        strokeDasharray="4 5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {pins.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <circle r="11" className="fill-ink stroke-surface" strokeWidth="2" />
          <text y="4" textAnchor="middle" className="fill-white font-mono" style={{ fontSize: 11, fontWeight: 500 }}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  )
}
