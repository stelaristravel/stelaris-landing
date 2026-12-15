import {
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react'
import { cn } from '../lib/cn'

type TextRevealTag = 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'

type TextRevealProps = {
  children: ReactNode
  as?: TextRevealTag
  /** `words` animates each word with a staggered blur-glide; `block` animates the whole text block smoothly. */
  variant?: 'words' | 'block'
  /** `mount` plays immediately on load (Hero); `scroll` plays once when scrolled into view. */
  mode?: 'mount' | 'scroll'
  /** Initial delay in ms before the animation starts. */
  delay?: number
  /** Per-word stagger in ms (only used when `variant="words"`). */
  stagger?: number
  /** Duration in ms for each word or block. */
  duration?: number
  id?: string
  className?: string
  style?: CSSProperties
}

/** Max staggered word index so long titles never feel sluggish. */
const MAX_WORD_INDEX = 14

/**
 * Luxury text reveal (cubic-bezier(0.16, 1, 0.3, 1), soft blur -> 0 + upward glide).
 * Content stays visible by default in SSR/prerendered HTML and respects `prefers-reduced-motion`.
 */
export function TextReveal({
  children,
  as: Tag = 'div',
  variant = 'words',
  mode = 'scroll',
  delay = 0,
  stagger = 48,
  duration,
  id,
  className,
  style,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (mode !== 'scroll') return
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.tx = 'static'
      return
    }

    // Already on screen at initial load (e.g. anchor jump): stay visible with no flash.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      el.dataset.tx = 'static'
      return
    }

    el.dataset.tx = 'ready'
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        raf = requestAnimationFrame(() => {
          el.dataset.tx = 'play'
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [mode])

  const resolvedDuration = duration ?? (variant === 'words' ? 880 : 820)
  const cssVars = {
    '--tx-delay': `${delay}ms`,
    '--tx-stagger': `${stagger}ms`,
    '--tx-dur': `${resolvedDuration}ms`,
    ...style,
  } as CSSProperties

  const content = variant === 'words' ? splitToWords(children, { value: 0 }) : children

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- polymorphic ref across intrinsic HTML tags
      ref={ref as never}
      id={id}
      data-tx={mode === 'mount' ? 'play' : undefined}
      className={cn(variant === 'block' && 'tx-block', className)}
      style={cssVars}
    >
      {content}
    </Tag>
  )
}

function splitToWords(node: ReactNode, counter: { value: number }): ReactNode {
  if (typeof node === 'string' || typeof node === 'number') {
    const parts = String(node).split(/(\s+)/)
    return parts.map((part, i) => {
      if (!part) return null
      if (/^\s+$/.test(part)) return part
      const wi = Math.min(counter.value++, MAX_WORD_INDEX)
      return (
        <span key={`${wi}-${i}`} className="tx-word" style={{ '--wi': wi } as CSSProperties}>
          {part}
        </span>
      )
    })
  }

  if (Array.isArray(node)) {
    return node.map((child, i) => {
      const result = splitToWords(child, counter)
      return isValidElement(result) && result.key == null ? cloneElement(result, { key: `n-${i}` }) : result
    })
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    if (node.props.children === undefined) return node
    return cloneElement(node as ReactElement<{ children?: ReactNode }>, {
      children: splitToWords(node.props.children, counter),
    })
  }

  return node
}
