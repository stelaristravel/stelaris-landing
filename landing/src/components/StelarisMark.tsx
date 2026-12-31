/**
 * Stelaris mark: a four-point star in a fine ring (BRAND.md §15).
 * PLACEHOLDER: traced from the proposal screenshot; replace with the vector when it arrives.
 *
 * Color comes from `currentColor`: olive-600 (the navy primary) on light backgrounds by default.
 * Minimum size 24px; app header uses 28–32px.
 */
type StelarisMarkProps = {
  size?: number
  className?: string
  /** Accessible name. Omit when the mark sits next to the visible word "Stelaris". */
  title?: string
}

export function StelarisMark({ size = 32, className = 'text-olive-600', title }: StelarisMarkProps) {
  const labelled = Boolean(title)
  return (
    <svg
      viewBox="0 0 100 100"
      width={Math.max(size, 24)}
      height={Math.max(size, 24)}
      fill="none"
      className={className}
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <circle cx="50" cy="50" r="46.2" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      <path d="M50 17C51.6 37 53 47 83 50C53 53 51.6 63 50 83C48.4 63 47 53 17 50C47 47 48.4 37 50 17Z" fill="currentColor" />
    </svg>
  )
}

/** Mark + brand name ("Stelaris") set in Fraunces: the compact header form (BRAND.md §6). */
export function StelarisWordmarkInline({ size = 30, className = '' }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <StelarisMark size={size} className="text-current" />
      <span className="font-display text-[1.375rem] leading-none font-[450] tracking-(--tracking-heading)">Stelaris</span>
    </span>
  )
}
