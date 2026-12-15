import { Check, Settings2 } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { brandSwitch } from '../content/copy'
import { BRANDS, setBrand, useBrand, type BrandKey } from '../lib/brandPreview'
import { cn } from '../lib/cn'
import { IconButton } from './Button'

const KEYS = Object.keys(BRANDS) as BrandKey[]

/**
 * Settings button in the nav (top right) with a small pop-up to switch the brand proposal
 * (lib/brandPreview.ts, BRAND.md §15). Non-modal: closes on Escape, on a click outside, or from the button.
 * The panel is [data-brand-keep] so its own labels keep both names.
 */
export function BrandSwitch({ className }: { className?: string }) {
  const brand = useBrand()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      rootRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className={cn('relative', className)} data-brand-keep>
      <IconButton
        label={brandSwitch.open}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={cn(open && 'bg-olive-50 text-ink')}
      >
        <Settings2 className="size-5" strokeWidth={1.5} />
      </IconButton>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          className="pop-in absolute top-full right-0 z-50 mt-2 w-[min(19rem,calc(100vw-2rem))] origin-top-right rounded-lg border border-line bg-surface p-4 shadow-(--shadow-overlay)"
        >
          <h2 id={titleId} className="text-lg">
            {brandSwitch.title}
          </h2>
          <p className="mt-1 text-sm text-ink-3">{brandSwitch.lead}</p>

          <fieldset className="mt-4 flex flex-col gap-2">
            <legend className="sr-only">{brandSwitch.title}</legend>
            {KEYS.map((key) => {
              const selected = brand === key
              const b = BRANDS[key]
              return (
                <label
                  key={key}
                  className={cn(
                    'flex min-h-14 cursor-pointer items-center gap-3 rounded-md border px-3 py-2 transition-colors duration-(--dur-fast)',
                    'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-olive-500',
                    selected ? 'border-olive-600 bg-olive-50' : 'border-line hover:bg-sunken',
                  )}
                >
                  <input
                    type="radio"
                    name="brand-proposal"
                    value={key}
                    checked={selected}
                    onChange={() => setBrand(key)}
                    className="sr-only"
                  />
                  {/* Swatches: each proposal's paper, primary and accent (preview data, lib/brandPreview.ts). */}
                  <span aria-hidden className="flex shrink-0 -space-x-1.5">
                    {b.swatches.map((c) => (
                      <span key={c} className="size-5 rounded-full border border-white/80 ring-1 ring-line" style={{ background: c }} />
                    ))}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-display text-base leading-tight font-[450] text-ink">{brandSwitch.options[key]}</span>
                    <span className="text-xs text-ink-3">{key === 'rovai' ? brandSwitch.rovaiNote : brandSwitch.stelarisNote}</span>
                  </span>
                  <Check
                    aria-hidden
                    className={cn('size-4 shrink-0 text-olive-600', selected ? 'opacity-100' : 'opacity-0')}
                    strokeWidth={2}
                  />
                </label>
              )
            })}
          </fieldset>
        </div>
      )}
    </div>
  )
}
