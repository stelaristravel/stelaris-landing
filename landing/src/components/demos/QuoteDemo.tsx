import { ArrowLeft, Check, RotateCcw, Send } from 'lucide-react'
import { useState } from 'react'
import { demo, play } from '../../content/copy'
import { Chip } from '../Chip'
import { Stamp } from '../Stamp'
import { DemoButton } from './ui'

type Phase = 'quote' | 'approved' | 'changes' | 'sent'

/**
 * Features tile F, interactive: the member flow (BRAND §10 key labels). Approve stamps the quote;
 * Request changes opens a few quick choices and sends them to the advisor. Every state has a way back.
 */
export function QuoteDemo() {
  const t = demo.team
  const q = play.quote
  const [phase, setPhase] = useState<Phase>('quote')
  const [picked, setPicked] = useState<string[]>([])

  const toggle = (c: string) => setPicked((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]))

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
        {phase === 'quote' || phase === 'changes' ? (
          <Stamp tone="info" className="rv-stamp hidden [--d:560ms] sm:inline-flex">
            {t.status}
          </Stamp>
        ) : (
          <Stamp
            key={phase}
            tone="success"
            icon={<Check className="size-3" strokeWidth={2.25} />}
            className="stamp-in hidden sm:inline-flex"
          >
            {phase === 'approved' ? q.approvedStamp : q.sentStamp}
          </Stamp>
        )}
      </div>

      <div className="flex items-end justify-between gap-3 rounded-sm border border-line bg-surface p-3">
        <p className="min-w-0 text-sm text-ink-2">{t.quote.title}</p>
        <p className="shrink-0 text-right">
          <span className="font-display text-xl font-[450] text-ink tabular-nums">{t.quote.price}</span>
          <span className="block text-xs text-ink-3">{t.quote.per}</span>
        </p>
      </div>

      <div aria-live="polite">
        {phase === 'quote' && (
          <div key="quote" className="swap-in flex gap-2">
            <DemoButton variant="primary" className="flex-1" onClick={() => setPhase('approved')}>
              {t.approve}
            </DemoButton>
            <DemoButton className="flex-1" onClick={() => setPhase('changes')}>
              {t.changes}
            </DemoButton>
          </div>
        )}

        {phase === 'approved' && (
          <div key="approved" className="swap-in flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm text-ink">
              <span className="stamp-in grid size-6 shrink-0 place-items-center rounded-full bg-success text-white [--d:80ms]">
                <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
              </span>
              {q.approvedBody}
            </p>
            <DemoButton
              variant="ghost"
              onClick={() => setPhase('quote')}
              icon={<RotateCcw aria-hidden className="size-4" strokeWidth={1.75} />}
            >
              {q.undo}
            </DemoButton>
          </div>
        )}

        {phase === 'changes' && (
          <div key="changes" className="swap-in flex flex-col gap-3">
            <p className="text-sm font-medium text-ink">{q.changesTitle}</p>
            <div className="flex flex-wrap gap-2">
              {q.changes.map((c) => (
                <Chip key={c} selected={picked.includes(c)} onClick={() => toggle(c)}>
                  {c}
                </Chip>
              ))}
            </div>
            <div className="flex gap-2">
              <DemoButton
                variant="primary"
                className="flex-1"
                disabled={picked.length === 0}
                onClick={() => setPhase('sent')}
                icon={<Send aria-hidden className="size-4" strokeWidth={1.75} />}
              >
                {q.send}
              </DemoButton>
              <DemoButton
                variant="ghost"
                onClick={() => {
                  setPicked([])
                  setPhase('quote')
                }}
              >
                {q.cancel}
              </DemoButton>
            </div>
          </div>
        )}

        {phase === 'sent' && (
          <div key="sent" className="swap-in flex items-center justify-between gap-3">
            <p className="text-sm text-ink">{q.sentBody(picked.length)}</p>
            <DemoButton
              variant="ghost"
              onClick={() => {
                setPicked([])
                setPhase('quote')
              }}
              icon={<ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} />}
            >
              {q.back}
            </DemoButton>
          </div>
        )}
      </div>
    </div>
  )
}
