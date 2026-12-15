import { LoaderCircle } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

/**
 * Buttons (BRAND.md §8).
 * - primary: olive-600, hover olive-700, press scale .98
 * - secondary: surface + line-strong border, hover sunken
 * - ghost: olive-600 text, hover olive-50
 * - destructive: outlined danger; filled only inside a confirm dialog
 * - inverse: for olive-700 surfaces (final CTA band, highlighted plan card)
 * Height 44 on mobile, 40 from md up. Only `transform` is transitioned (BRAND.md §11).
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'destructive-filled' | 'inverse'

const base =
  'relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-md font-sans text-base font-semibold ' +
  'h-11 px-5 md:h-10 ' +
  'transition-transform duration-(--dur-fast) ease-soft active:scale-[0.98] motion-reduce:active:scale-100 ' +
  'disabled:pointer-events-none aria-disabled:pointer-events-none ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-olive-600 text-white shadow-(--shadow-button) hover:bg-olive-700 hover:shadow-(--shadow-button-hover) active:bg-olive-700 disabled:bg-olive-200 disabled:text-olive-700 disabled:shadow-none',
  secondary:
    'border border-line-strong bg-surface text-ink shadow-(--shadow-button-quiet) hover:bg-sunken active:bg-sunken disabled:bg-sunken disabled:text-ink-3 disabled:shadow-none',
  ghost: 'text-olive-600 hover:bg-olive-50 active:bg-olive-100 disabled:text-ink-3',
  destructive:
    'border border-danger/40 bg-surface text-danger hover:bg-danger-bg active:bg-danger-bg disabled:text-ink-3 disabled:border-line',
  'destructive-filled': 'bg-danger text-white hover:bg-danger/90 disabled:opacity-50',
  inverse:
    'bg-sand text-olive-700 hover:bg-olive-100 active:bg-olive-200 focus-visible:outline-sand disabled:bg-olive-200 disabled:text-olive-700',
}

type CommonProps = {
  variant?: ButtonVariant
  /** Shows a spinner, swaps the label for `loadingText`, and blocks clicks. */
  loading?: boolean
  loadingText?: ReactNode
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

type AsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type AsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export type ButtonProps = AsButton | AsLink

export function buttonClasses(variant: ButtonVariant = 'primary', fullWidth = false, className?: string) {
  return cn(base, variants[variant], fullWidth && 'w-full', className)
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    loading = false,
    loadingText,
    leadingIcon,
    trailingIcon,
    fullWidth = false,
    className,
    children,
    ...rest
  } = props

  const content = (
    <>
      {loading ? (
        <LoaderCircle aria-hidden className="size-[18px] animate-spin motion-reduce:animate-none" strokeWidth={2} />
      ) : (
        leadingIcon
      )}
      <span>{loading && loadingText ? loadingText : children}</span>
      {!loading && trailingIcon}
    </>
  )

  const classes = buttonClasses(variant, fullWidth, cn(loading && 'cursor-wait', className))

  if (typeof rest.href === 'string') {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a {...anchorProps} className={classes}>
        {content}
      </a>
    )
  }

  const { type = 'button', disabled, ...buttonProps } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? (e) => e.preventDefault() : buttonProps.onClick}
      className={classes}
    >
      {content}
    </button>
  )
}

/**
 * Icon button: 44×44 on mobile, 40×40 from md, rounded-full, ghost style (BRAND.md §8).
 * `label` is required: icons that stand alone need an accessible name (BRAND.md §12).
 */
type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  tone?: 'default' | 'onDark'
  children: ReactNode
}

export function IconButton({ label, tone = 'default', className, children, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-11 shrink-0 items-center justify-center rounded-full md:size-10',
        'transition-transform duration-(--dur-fast) ease-soft active:scale-[0.96] motion-reduce:active:scale-100',
        'focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40',
        tone === 'default'
          ? 'text-ink-2 hover:bg-olive-50 hover:text-olive-700 active:bg-olive-100 focus-visible:outline-olive-500'
          : 'text-white hover:bg-white/10 active:bg-white/15 focus-visible:outline-sand',
        className,
      )}
    >
      {children}
    </button>
  )
}
