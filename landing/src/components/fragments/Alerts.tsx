import { Bell, ShieldCheck } from 'lucide-react'
import { demo } from '../../content/copy'
import { Stamp } from '../Stamp'

/** Check-in reminder row: "Check-in opens in 24h · AA123" (LANDING_SPEC §3.2). */
/** `newDot`: the clay "new" dot. Clay appears at most once per section (LANDING_SPEC §6). */
export function CheckinAlert({ newDot = false }: { newDot?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-olive-50 text-olive-600">
        <Bell className="size-[18px]" strokeWidth={1.5} />
        {newDot && <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-clay ring-2 ring-surface" />}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{demo.alerts.checkin.title}</p>
        <p className="font-mono text-xs text-ink-3">{demo.alerts.checkin.meta}</p>
      </div>
    </div>
  )
}

/** Official travel advisory, level 1 = olive (BRAND.md §4). Icon + word, never color alone. */
export function AdvisoryAlert() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-olive-50 text-olive-600">
        <ShieldCheck className="size-[18px]" strokeWidth={1.5} />
      </span>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-medium text-ink">
          {demo.alerts.advisory.title}
          <Stamp tone="success" className="h-5 px-1.5">
            {demo.alerts.advisory.stamp}
          </Stamp>
        </p>
        <p className="text-xs text-ink-3">{demo.alerts.advisory.meta}</p>
      </div>
    </div>
  )
}
