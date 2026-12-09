import { Clock, Heart, X } from 'lucide-react'
import { demo } from '../../content/copy'
import { photos } from '../../content/photos'
import { Tag } from '../Chip'

/**
 * Swipe card preview (Features tile B). A static stack: two cards behind, the current one in front,
 * skip / keep buttons below. The keep heart is the view's single clay accent (BRAND.md §4).
 * The real drag interaction belongs to the prototype (BRAND.md §11).
 */
export function SwipePreview() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-full max-w-[15rem]">
        <div className="absolute inset-x-3 top-2 bottom-0 translate-y-2 rotate-[4deg] rounded-lg border border-line bg-sunken" />
        <div className="absolute inset-x-2 top-1 bottom-0 translate-y-1 -rotate-[3deg] rounded-lg border border-line bg-surface" />
        <div className="relative overflow-hidden rounded-lg border border-line bg-surface">
          <img
            src={photos.sailboat.src}
            srcSet={photos.sailboat.srcSet}
            sizes="240px"
            alt=""
            width={photos.sailboat.width}
            height={photos.sailboat.height}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover saturate-[0.85] sepia-[0.08]"
          />
          <div className="flex flex-col gap-1.5 p-3">
            <p className="text-sm font-medium text-ink">{demo.swipe.title}</p>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1 text-xs text-ink-3">
                <Clock className="size-3.5" strokeWidth={1.5} />
                {demo.swipe.meta}
              </span>
            </div>
            <Tag className="self-start">{demo.swipe.tag}</Tag>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 pt-1">
        <span className="grid size-10 place-items-center rounded-full border border-line-strong bg-surface text-ink-2">
          <X className="size-[18px]" strokeWidth={1.75} />
        </span>
        <span className="font-mono text-xs text-ink-3 tabular-nums">{demo.swipe.count}</span>
        <span className="grid size-10 place-items-center rounded-full bg-clay text-white">
          <Heart className="size-[18px]" strokeWidth={1.75} fill="currentColor" />
        </span>
      </div>
    </div>
  )
}
