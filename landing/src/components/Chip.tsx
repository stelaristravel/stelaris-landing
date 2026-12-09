import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

/**
 * Chip / filter (BRAND.md §8): rounded-full, hairline border, h-8, px-3.
 * Selected = olive-600 fill, white text, plus a check-free state carried by aria-pressed.
 * The visual chip is 32px; an invisible hit area extends it to 44px for touch (BRAND.md §12).
 */
type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  selected?: boolean
  icon?: ReactNode
  children: ReactNode
}

export function Chip({ selected = false, icon, className, children, type = 'button', ...rest }: ChipProps) {
  return (
    <button
      {...rest}
      type={type}
      aria-pressed={selected}
      className={cn(
        'relative inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium whitespace-nowrap',
        // 30px padding box + 2 × 7px = 44px hit area
        'before:absolute before:-inset-y-[7px] before:inset-x-0 before:content-[""]',
        'transition-transform duration-(--dur-fast) ease-soft active:scale-[0.97] motion-reduce:active:scale-100',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500',
        'disabled:pointer-events-none disabled:opacity-50',
        selected
          ? 'border-olive-600 bg-olive-600 text-white hover:border-olive-700 hover:bg-olive-700'
          : 'border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink',
        className,
      )}
    >
      {icon}
      {children}
    </button>
  )
}

/** Static, non-interactive chip for tags inside UI fragments. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center gap-1 rounded-full border border-line bg-surface px-2.5 text-xs font-medium text-ink-2',
        className,
      )}
    >
      {children}
    </span>
  )
}
