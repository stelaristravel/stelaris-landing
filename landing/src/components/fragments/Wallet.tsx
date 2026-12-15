import { ChevronRight } from 'lucide-react'
import { demo } from '../../content/copy'
import { cn } from '../../lib/cn'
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
