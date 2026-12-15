import { ImageOff } from 'lucide-react'
import type { ComponentProps, ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

/**
 * Bento grid + tiles (BRAND.md §3.1, §7).
 * Grid: 4 cols mobile (12px gutters) · 6 cols tablet · 12 cols desktop (16px gutters), max width 1200.
 * Tiles: flat, 1px hairline, radius lg, no shadow at rest. Callers set spans (e.g. `lg:col-span-8 lg:row-span-2`)
 * so a screen mixes sizes instead of repeating identical cards.
 */

export function BentoGrid({ className, children, ...rest }: ComponentProps<'div'>) {
  return (
    <div {...rest} className={cn('grid grid-cols-4 gap-3 md:grid-cols-6 md:gap-4 lg:grid-cols-12', className)}>
      {children}
    </div>
  )
}

export type TileTone = 'surface' | 'sunken' | 'olive' | 'paper' | 'tint'
export type TileWash = 'sand' | 'olive' | 'mist' | 'clay' | 'slate' | 'dark'

const tileWashes: Record<TileWash, string> = {
  sand: 'tile-wash tile-wash-sand',
  olive: 'tile-wash tile-wash-olive',
  mist: 'tile-wash tile-wash-mist',
  clay: 'tile-wash tile-wash-clay',
  slate: 'tile-wash tile-wash-slate',
  dark: 'tile-wash tile-wash-dark',
}

const tileTones: Record<TileTone, string> = {
  // Resting shadows are hooks (tokens.css): none for Rovai today, the card shadow for Stelaris.
  surface: 'bg-surface border-line text-ink shadow-(--shadow-tile)',
  paper: 'bg-paper border-line text-ink shadow-(--shadow-tile)',
  sunken: 'bg-sunken border-transparent text-ink',
  olive: 'bg-olive-700 border-olive-700 text-white shadow-(--shadow-tile-dark)',
  tint: 'bg-olive-50 border-olive-100 text-ink shadow-(--shadow-tile)',
}

type BentoTileProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  tone?: TileTone
  /** Optional soft diffused color wash behind card content (index.css `.tile-wash-*`). */
  wash?: TileWash
  /** lg (20px) for tiles and cards; xl (28px) for hero tiles and the CTA band. */
  radius?: 'lg' | 'xl'
  /** Inside tiles: 20–24px (BRAND.md §7). */
  padding?: 'none' | 'md' | 'lg'
  /** Adds a hover border for tiles that are links or buttons. */
  interactive?: boolean
  children?: ReactNode
}

export function BentoTile({
  as: Tag = 'div',
  tone = 'surface',
  wash,
  radius = 'lg',
  padding = 'md',
  interactive = false,
  className,
  children,
  ...rest
}: BentoTileProps) {
  return (
    <Tag
      {...rest}
      className={cn(
        'relative min-w-0 overflow-hidden border',
        radius === 'xl' ? 'rounded-xl' : 'rounded-lg',
        padding === 'md' && 'p-5 md:p-6',
        padding === 'lg' && 'p-6 md:p-8',
        tileTones[tone],
        wash && tileWashes[wash],
        interactive && tone !== 'olive' && 'hover:border-line-strong',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

/**
 * Postcard photo (BRAND.md §3.4, §9): photo in a 6px surface mat, radius md, optional stamp on a corner.
 * Without `src` it renders a labeled placeholder (e.g. Paz's photo until she sends it).
 */
type PostcardProps = {
  src?: string
  srcSet?: string
  sizes?: string
  alt: string
  width?: number
  height?: number
  /** Aspect ratio of the photo area, e.g. "4 / 5". */
  aspect?: string
  stamp?: ReactNode
  stampPosition?: 'top-left' | 'bottom-right'
  pendingLabel?: string
  /** Sand mat for postcards on dark surfaces. */
  onDark?: boolean
  className?: string
  loading?: 'lazy' | 'eager'
}

export function Postcard({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  aspect = '4 / 3',
  stamp,
  stampPosition = 'bottom-right',
  pendingLabel = 'Photo coming soon',
  onDark = false,
  className,
  loading = 'lazy',
}: PostcardProps) {
  return (
    <figure
      className={cn(
        'relative rounded-md border p-(--mat)',
        onDark ? 'border-sand bg-sand' : 'border-line bg-surface',
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[calc(var(--radius-md)-var(--mat))]" style={{ aspectRatio: aspect }}>
        {src ? (
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            decoding="async"
            className="size-full object-cover saturate-[0.85] sepia-[0.08]"
          />
        ) : (
          <div role="img" aria-label={alt} className="flex size-full flex-col items-center justify-center gap-2 bg-sunken text-ink-3">
            <ImageOff aria-hidden className="size-5" strokeWidth={1.5} />
            <span className="text-sm">{pendingLabel}</span>
          </div>
        )}
      </div>
      {stamp && (
        <div
          className={cn(
            'absolute',
            stampPosition === 'bottom-right' ? '-right-2 -bottom-3' : '-top-3 -left-2',
          )}
        >
          {stamp}
        </div>
      )}
    </figure>
  )
}
