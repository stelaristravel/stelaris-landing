import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

/**
 * Phone frame for real UI fragments built with static data (LANDING_SPEC §3.2).
 * The screen holds live components, not a screenshot. Because the data is a demo,
 * the frame is announced as one image with a description and its contents are hidden from
 * assistive tech, so screen readers don't read fake bookings as page content.
 */
type PhoneFrameProps = {
  /** Describes what the screen shows, e.g. "Rovai itinerary screen for a Santorini trip". */
  label: string
  /** Rendered width in px; height follows a 9:19.5 screen. */
  width?: number
  /** Status bar time. */
  time?: string
  className?: string
  children: ReactNode
}

export function PhoneFrame({ label, width = 280, time = '9:41', className, children }: PhoneFrameProps) {
  return (
    <figure role="img" aria-label={label} className={cn('relative shrink-0', className)} style={{ width }}>
      {/* Bezel: ink, the only dark object in a light composition. */}
      <div className="rounded-[2.75rem] bg-ink p-[7px]">
        <div
          aria-hidden
          className="relative flex flex-col overflow-hidden rounded-[2.35rem] bg-paper"
          style={{ aspectRatio: '9 / 19.5' }}
        >
          {/* Status bar */}
          <div className="flex h-9 shrink-0 items-center justify-between px-6 pt-1 text-[0.6875rem] font-semibold text-ink tabular-nums">
            <span>{time}</span>
            <span className="absolute top-2 left-1/2 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-ink" />
            <span className="flex items-center gap-1" aria-hidden>
              <span className="h-2 w-3.5 rounded-[2px] border border-ink/70" />
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
          {/* Home indicator */}
          <div className="flex h-5 shrink-0 items-center justify-center">
            <span className="h-1 w-24 rounded-full bg-ink/80" />
          </div>
        </div>
      </div>
    </figure>
  )
}
