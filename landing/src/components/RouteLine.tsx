import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

/**
 * Dashed route line (BRAND.md §3.2), from the paper-plane path on the original logo.
 * Connects steps: how-it-works, stepper, timeline, trip status. Decorative: aria-hidden.
 * Drawn as an SVG line with percentage coordinates so the dash pattern never stretches.
 */
type RouteLineProps = {
  orientation?: 'horizontal' | 'vertical'
  tone?: 'olive' | 'muted' | 'onDark'
  className?: string
}

const lineTones = {
  olive: 'text-olive-500',
  muted: 'text-line-strong',
  onDark: 'text-olive-200',
}

export function RouteLine({ orientation = 'horizontal', tone = 'olive', className }: RouteLineProps) {
  const horizontal = orientation === 'horizontal'
  return (
    <svg
      aria-hidden
      focusable="false"
      className={cn(lineTones[tone], horizontal ? 'h-[2px] w-full' : 'h-full w-[2px]', className)}
    >
      <line
        x1={horizontal ? '0' : '1'}
        y1={horizontal ? '1' : '0'}
        x2={horizontal ? '100%' : '1'}
        y2={horizontal ? '1' : '100%'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Curved route motif with a start dot and an end pin, for the final CTA band (LANDING_SPEC §3.11).
 * Scales to its box; the stroke stays 1.5px.
 */
export function RouteCurve({ tone = 'onDark', className }: { tone?: RouteLineProps['tone']; className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 600 160"
      preserveAspectRatio="none"
      fill="none"
      className={cn(lineTones[tone ?? 'onDark'], className)}
    >
      <path
        d="M8 140 C 120 140, 150 40, 270 52 S 430 150, 520 70 S 580 28, 592 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 7"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/**
 * Stepper marker (BRAND.md §8): numbered circle; done = olive fill + check.
 * Pair it with a visible step title; the number alone is not the label.
 */
type StepMarkerProps = {
  n: number
  state?: 'upcoming' | 'current' | 'done'
  size?: 'sm' | 'md'
  className?: string
}

export function StepMarker({ n, state = 'upcoming', size = 'md', className }: StepMarkerProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'relative z-10 inline-grid shrink-0 place-items-center rounded-full border font-mono font-medium tabular-nums',
        size === 'md' ? 'size-10 text-sm' : 'size-8 text-xs',
        state === 'upcoming' && 'border-line-strong bg-surface text-ink-2',
        state === 'current' && 'border-olive-600 bg-surface text-olive-600 ring-4 ring-olive-50',
        state === 'done' && 'border-olive-600 bg-olive-600 text-white',
        className,
      )}
    >
      {state === 'done' ? <Check className={size === 'md' ? 'size-4' : 'size-3.5'} strokeWidth={2.25} /> : n}
    </span>
  )
}

/** Horizontal stepper: markers joined by the dashed route line. */
export function Stepper({
  steps,
  current,
  className,
}: {
  steps: ReadonlyArray<ReactNode>
  /** 0-based index of the current step. */
  current: number
  className?: string
}) {
  return (
    <ol className={cn('flex items-start', className)}>
      {steps.map((label, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'upcoming'
        return (
          <li
            key={i}
            className="relative flex flex-1 flex-col items-center gap-2 text-center"
            aria-current={state === 'current' ? 'step' : undefined}
          >
            {i < steps.length - 1 && (
              <RouteLine
                tone={i < current ? 'olive' : 'muted'}
                className="absolute top-4 left-1/2 w-full"
              />
            )}
            <StepMarker n={i + 1} state={state} size="sm" />
            <span className={cn('text-xs', state === 'upcoming' ? 'text-ink-3' : 'text-ink')}>
              <span className="sr-only">{`Step ${i + 1}${state === 'done' ? ', done' : ''}: `}</span>
              {label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
