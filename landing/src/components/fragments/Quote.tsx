import { demo } from '../../content/copy'
import { Stamp } from '../Stamp'

/**
 * Member flow preview (Features tile F): an advisor's quote the traveler approves or sends back.
 * Uses the key labels "Approve" and "Request changes" (BRAND.md §10). Static look-alike buttons.
 */
export function QuotePreview() {
  const t = demo.team
  return (
    <div className="flex flex-col gap-3 rounded-md border border-line bg-paper p-3.5">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-olive-600 font-mono text-xs font-medium text-white">
          {t.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-ink">
            {t.advisor} <span className="font-normal text-ink-3">· {t.role}</span>
          </p>
          <p className="truncate text-xs text-ink-2">{t.message}</p>
        </div>
        <Stamp tone="info" className="hidden sm:inline-flex">
          {t.status}
        </Stamp>
      </div>
      <div className="flex items-end justify-between gap-3 rounded-sm border border-line bg-surface p-3">
        <p className="min-w-0 text-sm text-ink-2">{t.quote.title}</p>
        <p className="shrink-0 text-right">
          <span className="font-display text-xl font-[450] text-ink tabular-nums">{t.quote.price}</span>
          <span className="block text-xs text-ink-3">{t.quote.per}</span>
        </p>
      </div>
      <div className="flex gap-2">
        <span className="inline-flex h-9 flex-1 items-center justify-center rounded-md bg-olive-600 text-sm font-semibold text-white">
          {t.approve}
        </span>
        <span className="inline-flex h-9 flex-1 items-center justify-center rounded-md border border-line-strong bg-surface text-sm font-semibold text-ink">
          {t.changes}
        </span>
      </div>
    </div>
  )
}
