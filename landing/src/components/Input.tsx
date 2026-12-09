import { AlertCircle, Check, ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type Ref, type SelectHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

/**
 * Form fields (BRAND.md §8): label above (14px, ink-2), helper or error below.
 * Field: surface, line-strong border, radius sm, height 44.
 * Focus: border olive-500 + olive-200 ring. Error shows an icon + text, never color alone (BRAND.md §12).
 * `tone="onDark"` is for the olive-700 final CTA band: the field stays light, labels and messages go light.
 */

type Tone = 'default' | 'onDark'

type FieldShellProps = {
  id: string
  label: string
  labelHidden?: boolean
  helper?: ReactNode
  error?: ReactNode
  tone?: Tone
  className?: string
  children: ReactNode
}

const fieldBase =
  'block w-full h-11 rounded-sm border bg-surface px-3.5 text-base text-ink placeholder:text-ink-3 ' +
  'outline-none ' +
  'focus:border-olive-500 focus:ring-[3px] focus:ring-olive-200 ' +
  'disabled:cursor-not-allowed disabled:bg-sunken disabled:text-ink-3 disabled:border-line'

const fieldBorder = (invalid: boolean) =>
  invalid ? 'border-danger focus:border-danger focus:ring-danger-bg' : 'border-line-strong hover:border-ink-3'

function FieldShell({ id, label, labelHidden, helper, error, tone = 'default', className, children }: FieldShellProps) {
  const onDark = tone === 'onDark'
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={id}
        className={cn('text-sm font-medium', onDark ? 'text-olive-50' : 'text-ink-2', labelHidden && 'sr-only')}
      >
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className={cn(
            'flex items-start gap-1.5 text-sm',
            onDark ? 'rounded-xs bg-danger-bg px-2 py-1 text-danger' : 'text-danger',
          )}
        >
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={`${id}-helper`} className={cn('text-sm', onDark ? 'text-olive-100' : 'text-ink-3')}>
          {helper}
        </p>
      ) : null}
    </div>
  )
}

function describedBy(id: string, error?: ReactNode, helper?: ReactNode) {
  if (error) return `${id}-error`
  if (helper) return `${id}-helper`
  return undefined
}

// ---------------------------------------------------------------------------

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  id?: string
  /** React 19: passed straight through to the <input>. */
  ref?: Ref<HTMLInputElement>
  label: string
  labelHidden?: boolean
  helper?: ReactNode
  error?: ReactNode
  tone?: Tone
  wrapperClassName?: string
}

export function Input({ id, label, labelHidden, helper, error, tone, wrapperClassName, className, ...rest }: InputProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  return (
    <FieldShell
      id={fieldId}
      label={label}
      labelHidden={labelHidden}
      helper={helper}
      error={error}
      tone={tone}
      className={wrapperClassName}
    >
      <input
        {...rest}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, error, helper)}
        className={cn(fieldBase, fieldBorder(Boolean(error)), className)}
      />
    </FieldShell>
  )
}

// ---------------------------------------------------------------------------

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & {
  id?: string
  label: string
  helper?: ReactNode
  error?: ReactNode
  tone?: Tone
  placeholder?: string
  options: ReadonlyArray<string>
  wrapperClassName?: string
}

export function Select({
  id,
  label,
  helper,
  error,
  tone,
  placeholder,
  options,
  wrapperClassName,
  className,
  ...rest
}: SelectProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  return (
    <FieldShell id={fieldId} label={label} helper={helper} error={error} tone={tone} className={wrapperClassName}>
      <div className="relative">
        <select
          {...rest}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(fieldId, error, helper)}
          className={cn(fieldBase, fieldBorder(Boolean(error)), 'appearance-none pr-10', className)}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink-2"
          strokeWidth={1.75}
        />
      </div>
    </FieldShell>
  )
}

// ---------------------------------------------------------------------------

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> & {
  id?: string
  ref?: Ref<HTMLInputElement>
  label: ReactNode
  error?: ReactNode
  tone?: Tone
}

/** Checkbox with a 44px tall hit area: the whole row is the label. */
export function Checkbox({ id, label, error, tone = 'default', className, ...rest }: CheckboxProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const onDark = tone === 'onDark'
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={fieldId} className="group flex min-h-11 cursor-pointer items-center gap-3">
        <span className="relative grid size-5 shrink-0 place-items-center">
          <input
            {...rest}
            id={fieldId}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${fieldId}-error` : undefined}
            className={cn(
              'peer size-5 cursor-pointer appearance-none rounded-[5px] border bg-surface outline-none',
              'checked:border-olive-600 checked:bg-olive-600',
              'focus-visible:ring-[3px] focus-visible:ring-olive-200 focus-visible:border-olive-500',
              'disabled:cursor-not-allowed disabled:opacity-60 disabled:not-checked:bg-sunken',
              error ? 'border-danger' : 'border-ink-3 group-hover:border-ink-2',
            )}
          />
          <Check
            aria-hidden
            className="pointer-events-none absolute size-3.5 text-white opacity-0 transition-opacity duration-(--dur-fast) peer-checked:opacity-100"
            strokeWidth={2.5}
          />
        </span>
        <span className={cn('text-base', onDark ? 'text-white' : 'text-ink')}>{label}</span>
      </label>
      {error && (
        <p
          id={`${fieldId}-error`}
          role="alert"
          className={cn(
            'flex items-start gap-1.5 text-sm',
            onDark ? 'rounded-xs bg-danger-bg px-2 py-1 text-danger' : 'text-danger',
          )}
        >
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
