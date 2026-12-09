/**
 * Placeholder photography (BRAND.md §9). Prototype-only: loaded from Unsplash's CDN under the
 * Unsplash License. Launch photos need licensing or Paz's own photos (BRAND §13.6).
 * Phase 6 moves these to local WebP/AVIF files with explicit sizes (LANDING_SPEC §5).
 */
const unsplash = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&crop=entropy&auto=format&q=70`

export const photos = {
  /** "White buildings on Oia cliffside" by James Ting — https://unsplash.com/photos/6N2mSJsKTtA */
  santorini: {
    src: unsplash('photo-1580502304784-8985b7eb7260', 720, 900),
    srcSet: `${unsplash('photo-1580502304784-8985b7eb7260', 360, 450)} 360w, ${unsplash('photo-1580502304784-8985b7eb7260', 720, 900)} 720w`,
    width: 720,
    height: 900,
  },
  /** "Sail boat on the Aegean" by Hugo L. Casanova — https://unsplash.com/photos/lqMx_gA8jUQ */
  sailboat: {
    src: unsplash('photo-1549065356-077c4e3890a6', 600, 600),
    srcSet: `${unsplash('photo-1549065356-077c4e3890a6', 300, 300)} 300w, ${unsplash('photo-1549065356-077c4e3890a6', 600, 600)} 600w`,
    width: 600,
    height: 600,
  },
} as const
