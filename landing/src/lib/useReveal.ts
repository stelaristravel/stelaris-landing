import { useEffect, useRef, type CSSProperties } from 'react'

/**
 * Scroll reveal for a short list (BRAND.md §11: fade + rise, stagger 30ms, max 6 items).
 *
 * Put the ref on the container, `data-reveal-item` and `style={{ '--i': n }}` on each item.
 * The content is always visible by default; this only adds an entrance:
 * - container already on screen when the page loads → data-reveal="static" (no animation, no flash);
 * - container still below the fold → data-reveal="animate" is set just before it scrolls in,
 *   so the items fade up as they arrive. It runs once.
 * The CSS lives in index.css; reduced motion turns it into a short fade.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return

    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.reveal = 'static'
      return
    }

    // Fire while the container is still ~10% of a screen below the fold.
    // The switch happens inside requestAnimationFrame: if the page isn't painting (hidden tab,
    // headless capture), rAF never runs and the items simply stay visible instead of being
    // frozen on the first, transparent keyframe.
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        raf = requestAnimationFrame(() => {
          el.dataset.reveal = 'animate'
        })
      },
      { rootMargin: '0px 0px 10% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return ref
}

/** Inline style for the n-th revealed item (also used by `.enter`). */
export const revealIndex = (i: number) => ({ '--i': i }) as CSSProperties
