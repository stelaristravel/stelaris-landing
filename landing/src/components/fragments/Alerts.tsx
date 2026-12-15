import { Bell } from 'lucide-react'
import type { CSSProperties } from 'react'
import { demo } from '../../content/copy'

/** Check-in reminder row: "Check-in opens in 24h · AA123" (LANDING_SPEC §3.2). */
/** `newDot`: the clay "new" dot. Clay appears at most once per section (LANDING_SPEC §6). */
/** `pingDelay`: the dot sends one soft ring when the row arrives (hero entrance). */
export function CheckinAlert({ newDot = false, pingDelay }: { newDot?: boolean; pingDelay?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-olive-50 text-olive-600">
        <Bell className="size-[18px]" strokeWidth={1.5} />
        {newDot && (
          <span className="absolute top-1.5 right-1.5 size-2">
            {pingDelay && (
              <span
                aria-hidden
                className="ping-once absolute inset-0 rounded-full bg-clay"
                style={{ '--delay': pingDelay } as CSSProperties}
              />
            )}
            <span className="absolute inset-0 rounded-full bg-clay ring-2 ring-surface" />
          </span>
        )}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{demo.alerts.checkin.title}</p>
        <p className="font-mono text-xs text-ink-3">{demo.alerts.checkin.meta}</p>
      </div>
    </div>
  )
}
