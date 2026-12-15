import { Check, ChevronRight, FolderCheck, RotateCcw, ScanLine } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { demo, play } from '../../content/copy'
import { cn } from '../../lib/cn'
import { Stamp } from '../Stamp'
import { IconCircle } from '../fragments/icons'
import { DemoButton } from './ui'

type Doc = { kind: string; title: string; code: string; meta: string }
type Phase = 'idle' | 'scanning' | 'done'

/**
 * Features tile C, interactive: open any document to see where it was filed; "Scan document"
 * runs a short scan and the new document slides into the top of the list with its own stamp.
 * The list keeps four rows so the tile never changes height.
 */
export function WalletDemo() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [open, setOpen] = useState<string | null>(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const docs: Doc[] =
    phase === 'done' ? [play.wallet.scanned, ...demo.wallet.docs.slice(0, 3)] : [...demo.wallet.docs.slice(0, 4)]

  const scan = () => {
    if (phase === 'done') {
      setPhase('idle')
      setOpen(null)
      return
    }
    setPhase('scanning')
    timer.current = window.setTimeout(() => {
      setPhase('done')
      setOpen(play.wallet.scanned.title)
    }, 1400)
  }

  return (
    <div className="flex flex-1 flex-col">
      <ul className="flex flex-col divide-y divide-line">
        {docs.map((d) => {
          const expanded = open === d.title
          const isNew = phase === 'done' && d.title === play.wallet.scanned.title
          return (
            <li key={d.title} className={cn(isNew && 'notify-now')}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : d.title)}
                className="group/doc flex min-h-14 w-full items-center gap-3 rounded-sm py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500"
              >
                <IconCircle name={d.kind} />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-snug font-medium text-ink">{d.title}</span>
                  <span className="block text-xs leading-snug text-ink-3">
                    <span className="font-mono text-ink-2 tabular-nums">{d.code}</span> · {d.meta}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden
                  className={cn(
                    'size-4 shrink-0 text-ink-3 transition-[rotate,color] duration-(--dur-base) ease-soft group-hover/doc:text-ink',
                    expanded && 'rotate-90 text-ink',
                  )}
                  strokeWidth={1.5}
                />
              </button>
              {expanded && (
                <p className="swap-in mb-2 ml-12 flex items-center gap-1.5 rounded-sm bg-olive-50 px-2 py-1.5 text-xs text-olive-700">
                  <FolderCheck aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} />
                  {play.wallet.filed}
                </p>
              )}
            </li>
          )
        })}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line pt-4">
        <DemoButton
          onClick={scan}
          disabled={phase === 'scanning'}
          aria-live="polite"
          icon={
            phase === 'done' ? (
              <RotateCcw aria-hidden className="size-4" strokeWidth={1.5} />
            ) : (
              <span className="relative inline-flex">
                <ScanLine aria-hidden className="size-4" strokeWidth={1.5} />
              </span>
            )
          }
          className="disabled:opacity-100"
        >
          {phase === 'scanning' ? play.wallet.scanning : phase === 'done' ? play.wallet.scanAgain : demo.wallet.scan}
        </DemoButton>

        {phase === 'scanning' ? (
          // A document under the scanner: a line sweeps it while the scan runs.
          <span aria-hidden className="relative h-9 w-14 overflow-hidden rounded-sm border border-line-strong bg-paper">
            <span className="absolute inset-x-2 top-2 h-1 rounded-full bg-line" />
            <span className="absolute inset-x-2 top-4 h-1 w-6 rounded-full bg-line" />
            <span className="scan-line absolute inset-x-0 top-0 h-0.5 bg-olive-500 [--scan-h:34px]" />
          </span>
        ) : (
          <Stamp
            key={phase}
            tone="success"
            icon={<Check className="size-3" strokeWidth={2.25} />}
            className={phase === 'done' ? 'stamp-in' : 'rv-stamp [--d:520ms]'}
          >
            {phase === 'done' ? play.wallet.scannedStamp : demo.wallet.recognized}
          </Stamp>
        )}
      </div>
    </div>
  )
}
