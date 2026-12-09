import logoOlive from '../assets/logo/rovai-logo-olive.png'
import logoWhite from '../assets/logo/rovai-logo-white.png'
import { brand } from '../content/copy'

/**
 * Full lockup: mark + ROVAI wordmark + tagline (BRAND.md §6).
 * Use only on the landing hero, auth screens and footer.
 * The wordmark is never recreated in another font, so this uses the recolored raster
 * (TEMPORARY: recolored from a 127px original; needs Paz's vector before launch).
 */
type RovaiLockupProps = {
  /** olive on paper/surface (default); white on olive-700/800, ink, or photos with an overlay */
  tone?: 'olive' | 'white'
  /** Rendered width in px. Minimum 96 (BRAND.md §6). */
  width?: number
  className?: string
}

const RATIO = 632 / 440

export function RovaiLockup({ tone = 'olive', width = 120, className = '' }: RovaiLockupProps) {
  const w = Math.max(width, 96)
  return (
    <img
      src={tone === 'white' ? logoWhite : logoOlive}
      alt={brand.logoAlt}
      width={w}
      height={Math.round(w * RATIO)}
      className={className}
      decoding="async"
    />
  )
}
