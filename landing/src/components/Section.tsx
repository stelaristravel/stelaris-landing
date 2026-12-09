import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

/** Page container: max 1200px, 16px side padding on mobile (BRAND.md §7). */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-(--container-page) px-4 md:px-8', className)}>{children}</div>
}

/** A landing section inside the page container. Vertical rhythm is set by <main>. */
export function Section({
  className,
  containerClassName,
  children,
  ...rest
}: HTMLAttributes<HTMLElement> & { containerClassName?: string }) {
  return (
    <section {...rest} className={cn('scroll-mt-20', className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
