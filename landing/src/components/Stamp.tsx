import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

/**
 * Passport stamp (BRAND.md §3.3, §8): mono, uppercase, outlined. Built on the `.stamp` utility in tokens.css.
 * For statuses, tags, plan badges and "Early access". Status tones always pair with an icon or word,
 * never color alone (BRAND.md §12). Clay is never used for stamp text (BRAND.md §4: never small text).
 */
export type StampTone = 'olive' | 'ink' | 'sand' | 'onDark' | 'success' | 'warning' | 'danger' | 'info'

const tones: Record<StampTone, string> = {
  olive: 'text-olive-600',
  ink: 'text-ink-2',
  sand: 'bg-sand text-olive-700 border-olive-700/40',
  onDark: 'text-sand',
  success: 'bg-success-bg text-success',
  warning: 'bg-warning-bg text-warning',
  danger: 'bg-danger-bg text-danger',
  info: 'bg-info-bg text-info',
}

type StampProps = {
  tone?: StampTone
  icon?: ReactNode
  /** Slight rotation, for a stamp overlapping a postcard corner. */
  tilt?: boolean
  className?: string
  children: ReactNode
}

export function Stamp({ tone = 'olive', icon, tilt = false, className, children }: StampProps) {
  return (
    <span className={cn('stamp', tones[tone], tilt && '-rotate-3', className)}>
      {icon}
      {children}
    </span>
  )
}
