import { X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState, type ReactNode, type SyntheticEvent } from 'react'
import { cn } from '../lib/cn'
import { useReducedMotion } from '../lib/useReducedMotion'
import { IconButton } from './Button'

/**
 * Sheet / dialog (BRAND.md §8): surface, radius xl, shadow-overlay.
 * - side="bottom": mobile sheet sliding up from the bottom (waitlist follow-up step)
 * - side="full": full-height sheet (mobile nav menu)
 * - side="center": centered dialog (desktop confirmations)
 * Built on native <dialog>.showModal(): focus trap, Esc, inert page and top layer for free.
 * Motion: enter 320ms, exit 220ms, ease-soft, transform + opacity; exit plays before the dialog closes.
 * Reduced motion: no travel, a short fade only (BRAND.md §11).
 */
type SheetProps = {
  open: boolean
  onClose: () => void
  title: string
  /** Visually hide the title (it still names the dialog). */
  titleHidden?: boolean
  description?: ReactNode
  side?: 'bottom' | 'full' | 'center'
  closeLabel?: string
  /** Extra content in the header row, e.g. the logo in the nav menu. */
  headerStart?: ReactNode
  className?: string
  children: ReactNode
}

/** Exit is faster than enter (320ms in, 220ms out): the system responds, the user isn't watching it arrive. */
const EXIT_MS = 220

export function Sheet({
  open,
  onClose,
  title,
  titleHidden = false,
  description,
  side = 'bottom',
  closeLabel = 'Close',
  headerStart,
  className,
  children,
}: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const [visible, setVisible] = useState(false)
  const reduced = useReducedMotion()
  const titleId = useId()
  const descId = useId()

  // Open: showModal, then flip `visible` on the next frame so the enter transition runs.
  // Close: flip `visible` off, wait for the exit, then close the dialog.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    let raf = 0
    let timer = 0
    if (open && !dialog.open) {
      dialog.showModal()
      // Mark a field with data-autofocus to start there instead of on the close button.
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus()
      raf = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
    } else if (!open && dialog.open) {
      setVisible(false)
      timer = window.setTimeout(() => dialog.close(), reduced ? 120 : EXIT_MS)
    }
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [open, reduced])

  // Esc fires `cancel`: route it through onClose so the exit animation plays.
  const onCancel = useCallback(
    (e: SyntheticEvent<HTMLDialogElement>) => {
      e.preventDefault()
      onClose()
    },
    [onClose],
  )

  const panelPosition = {
    bottom:
      'inset-x-0 bottom-0 max-h-[90dvh] rounded-t-xl md:inset-x-auto md:bottom-auto md:top-1/2 md:left-1/2 md:w-[min(30rem,calc(100vw-2rem))] md:rounded-xl',
    full: 'inset-0 h-dvh w-full',
    center: 'top-1/2 left-1/2 w-[min(28rem,calc(100vw-2rem))] rounded-xl',
  }[side]

  // Enter/exit transforms per side. On md+, the bottom sheet becomes a centered dialog.
  const hiddenTransform = {
    // v1.1 pop-up: on desktop the dialog fades in and scales .96 → 1 from the center.
    bottom: 'translate-y-full md:-translate-x-1/2 md:-translate-y-[calc(50%-12px)] md:scale-[0.96] md:opacity-0',
    full: 'translate-y-3 opacity-0',
    center: '-translate-x-1/2 -translate-y-[calc(50%-12px)] opacity-0 scale-[0.98]',
  }[side]
  const shownTransform = {
    bottom: 'translate-y-0 opacity-100 md:-translate-x-1/2 md:-translate-y-1/2 md:scale-100',
    full: 'translate-y-0 opacity-100',
    center: '-translate-x-1/2 -translate-y-1/2 opacity-100 scale-100',
  }[side]
  // Reduced motion: no travel, only a short fade (the duration token drops to 120ms).
  const hidden = reduced ? `${shownTransform.replace('opacity-100', '')} opacity-0` : hiddenTransform

  return (
    <dialog
      ref={ref}
      onCancel={onCancel}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-ink backdrop:bg-transparent"
    >
      {/* Backdrop: click to close. */}
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-ink/40 transition-opacity ease-soft',
          visible ? 'duration-(--dur-slow)' : 'duration-(--dur-base)',
          visible ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        className={cn(
          'absolute flex flex-col overflow-hidden bg-surface shadow-(--shadow-overlay)',
          'transition-[translate,scale,opacity] ease-soft',
          visible ? 'duration-(--dur-slow)' : 'duration-(--dur-base)',
          panelPosition,
          visible ? shownTransform : hidden,
          className,
        )}
      >
        {side === 'bottom' && (
          <div aria-hidden className="flex justify-center pt-2.5 md:hidden">
            <span className="h-1 w-10 rounded-full bg-line-strong" />
          </div>
        )}
        <div className="flex items-start justify-between gap-4 px-5 pt-4 md:px-6 md:pt-5">
          <div className="flex min-w-0 flex-col gap-1">
            {headerStart}
            <h2 id={titleId} className={cn('pt-1.5 text-2xl', titleHidden && 'sr-only')}>
              {title}
            </h2>
            {description && (
              <p id={descId} className="text-base text-ink-2">
                {description}
              </p>
            )}
          </div>
          <IconButton label={closeLabel} onClick={onClose} className="-mr-2">
            <X className="size-5" strokeWidth={1.5} />
          </IconButton>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-6">
          {children}
        </div>
      </div>
    </dialog>
  )
}
