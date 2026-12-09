import { Plus } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { cn } from '../lib/cn'

/**
 * Accordion for the FAQ (LANDING_SPEC §3.10). Button + region pattern, several items may be open.
 * Motion (BRAND.md §11): no height animation (transform/opacity only). The answer appears in place
 * and fades up 4px; the plus turns 45° into a close mark.
 */
export type AccordionItem = { id?: string; question: string; answer: ReactNode }

type AccordionProps = {
  items: ReadonlyArray<AccordionItem>
  /** Indexes open on first render. */
  defaultOpen?: number[]
  /** Fires when an item opens (analytics: faq_open). */
  onOpen?: (item: AccordionItem, index: number) => void
  className?: string
}

export function Accordion({ items, defaultOpen = [], onOpen, className }: AccordionProps) {
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpen))
  const baseId = useId()

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else {
        next.add(i)
        onOpen?.(items[i], i)
      }
      return next
    })
  }

  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((item, i) => {
        const isOpen = open.has(i)
        const buttonId = `${baseId}-q${i}`
        const panelId = `${baseId}-a${i}`
        return (
          <div key={item.id ?? item.question} className="border-b border-line">
            <h3 className="font-sans text-lg font-medium tracking-normal">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className={cn(
                  'group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left text-ink',
                  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500',
                )}
              >
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-full border transition-[transform] duration-(--dur-base) ease-soft',
                    isOpen
                      ? 'rotate-45 border-olive-600 bg-olive-600 text-white'
                      : 'border-line-strong text-ink-2 group-hover:border-olive-500 group-hover:text-olive-600',
                  )}
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 animate-[rise-in_var(--dur-base)_var(--ease-soft)] motion-reduce:animate-[fade-in_var(--dur-base)_var(--ease-soft)]"
            >
              <p className="max-w-[62ch] text-base text-ink-2">{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
