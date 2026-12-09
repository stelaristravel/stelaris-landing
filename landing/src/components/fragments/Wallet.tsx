import { ChevronRight, ScanLine, Check } from 'lucide-react'
import { demo } from '../../content/copy'
import { cn } from '../../lib/cn'
import { Stamp } from '../Stamp'
import { IconCircle } from './icons'

type Doc = (typeof demo.wallet.docs)[number]

/** Travel Wallet document row: icon circle, title, masked code in mono, meta, chevron (BRAND.md §8). */
export function WalletRow({ doc, className }: { doc: Doc; className?: string }) {
  return (
    <div className={cn('flex min-h-14 items-center gap-3', className)}>
      <IconCircle name={doc.kind} />
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug font-medium text-ink">{doc.title}</p>
        <p className="text-xs leading-snug text-ink-3">
          <span className="font-mono text-ink-2 tabular-nums">{doc.code}</span> · {doc.meta}
        </p>
      </div>
      <ChevronRight aria-hidden className="size-4 shrink-0 text-ink-3" strokeWidth={1.5} />
    </div>
  )
}

/** The wallet list with a "Scan document" action and a recognized stamp. */
export function WalletList({ count = 4 }: { count?: number }) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-col divide-y divide-line">
        {demo.wallet.docs.slice(0, count).map((d) => (
          <WalletRow key={d.title} doc={d} className="py-1" />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
        <span className="inline-flex h-9 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 text-sm font-semibold text-ink">
          <ScanLine className="size-4" strokeWidth={1.5} />
          {demo.wallet.scan}
        </span>
        <Stamp tone="success" icon={<Check className="size-3" strokeWidth={2.25} />}>
          {demo.wallet.recognized}
        </Stamp>
      </div>
    </div>
  )
}
