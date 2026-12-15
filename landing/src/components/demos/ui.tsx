import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

/**
 * Small building blocks for the interactive demos (v1.1). They follow BRAND §8 (buttons, chips,
 * segmented control) at the scale of a UI fragment, and keep the 44px touch target (LANDING_SPEC
 * checklist) with an invisible hit area around controls drawn smaller than that.
 */

/** Press feedback (Emil: scale .97 on :active) + focus ring. */
export const pressable =
  'transition-transform duration-(--dur-fast) ease-soft active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500'

/** Extends a 36px control to a 44px hit area. */
export const hit36 = "relative before:absolute before:-inset-1 before:content-['']"

type DemoButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  icon?: ReactNode
}

/** h-9 demo button (the full-size Button is 44/40px; these live inside tiles). */
export function DemoButton({
  variant = 'secondary',
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: DemoButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={cn(
        'inline-flex h-9 items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold whitespace-nowrap',
        'disabled:pointer-events-none disabled:opacity-50',
        hit36,
        pressable,
        variant === 'primary' && 'bg-olive-600 text-white shadow-(--shadow-button) hover:bg-olive-700',
        variant === 'secondary' &&
          'border border-line-strong bg-surface text-ink shadow-(--shadow-button-quiet) hover:bg-sunken',
        variant === 'ghost' && 'text-olive-600 hover:bg-olive-50',
        className,
      )}
    >
      {icon}
      {children}
    </button>
  )
}

/** Segmented control (BRAND §8): one choice of a few, as pressed buttons in a group. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: ReadonlyArray<{ value: T; label: string }>
  value: T
  onChange: (v: T) => void
  label: string
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('flex rounded-full bg-sunken p-1 text-xs font-medium', className)}
    >
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={cn(
              'relative flex-1 rounded-full py-1.5 text-center transition-colors duration-(--dur-fast)',
              "before:absolute before:-inset-y-2 before:inset-x-0 before:content-['']",
              'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-olive-500',
              on
                ? 'border border-line bg-surface text-ink shadow-(--shadow-button-quiet)'
                : 'text-ink-3 hover:text-ink',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

/** On/off switch (role="switch"), 44px wide hit area. */
export function Switch({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  className?: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border transition-colors duration-(--dur-base) ease-soft',
        "before:absolute before:-inset-2.5 before:content-['']",
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500',
        checked ? 'border-olive-600 bg-olive-600' : 'border-line-strong bg-sunken',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-[18px] rounded-full bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.15)] transition-[translate] duration-(--dur-base) ease-soft',
          checked ? 'translate-x-[19px]' : 'translate-x-[2px]',
        )}
      />
    </button>
  )
}

/** Wrapper for a demo inside a tile: a labelled group so assistive tech knows it's a sample. */
export function Demo({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className={className}>
      {children}
    </div>
  )
}
