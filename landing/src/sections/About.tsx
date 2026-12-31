import { RotateCw } from 'lucide-react'
import { useState } from 'react'
import { StelarisMark } from '../components/StelarisMark'
import { cn } from '../lib/cn'
import { useReveal } from '../lib/useReveal'
import { BentoTile, Postcard } from '../components/BentoTile'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { Stamp } from '../components/Stamp'
import { TextReveal } from '../components/TextReveal'
import { SHOW_BUILT_WITH, about, play } from '../content/copy'
import { SECTION_IDS } from '../lib/links'

/**
 * About (LANDING_SPEC §3.8): who created Rovai and why. 2-column bento: Paz's photo in a postcard
 * frame (placeholder until she sends it) and the story. Copy is a placeholder (BRAND §13.5).
 */
export function About() {
  const reveal = useReveal<HTMLDivElement>()
  return (
    <Section id={SECTION_IDS.about} aria-labelledby="about-title">
      {/* Moment: the story rises in and the photo is placed on its mat. */}
      <div ref={reveal} className="grid gap-3 md:grid-cols-12 md:gap-4">
        <BentoTile
          tone="sunken"
          radius="xl"
          className="flex flex-col items-center justify-center gap-5 p-6 md:col-span-5 md:p-8 lg:p-12"
        >
          <FlipPostcard />
        </BentoTile>
        <BentoTile
          as="article"
          radius="xl"
          padding="lg"
          wash="clay"
          className="rv-rise order-first flex flex-col justify-center md:order-none md:col-span-7 lg:p-12"
        >
          <SectionHeader
            id="about-title"
            stamp={<Stamp tone="ink">{about.stamp}</Stamp>}
            title={about.title}
            size="lg"
          />
          <TextReveal as="p" mode="scroll" variant="block" delay={180} className="mt-6 max-w-[60ch] text-lg text-ink-2">
            {about.body}
          </TextReveal>
          {SHOW_BUILT_WITH && (
            <TextReveal as="p" mode="scroll" variant="block" delay={260} className="mt-8 text-sm text-ink-3">
              {about.builtWith}
            </TextReveal>
          )}
        </BentoTile>
      </div>
    </Section>
  )
}

/**
 * v1.1, interactive: the postcard turns over (3D, 640ms, strong ease-in-out) to show its back:
 * a short note from the team, an address line and a postmark. Reduced motion: the faces crossfade.
 */
function FlipPostcard() {
  const [flipped, setFlipped] = useState(false)
  return (
    <>
      <div className="rv-place w-full max-w-[13rem] [perspective:1200px] [--d:160ms] md:max-w-[20rem]">
        <div data-flipped={flipped} className="flip-card relative">
          <div className="flip-face flip-front" aria-hidden={flipped}>
            <Postcard alt={about.photoAlt} pendingLabel={about.photoPending} aspect="4 / 5" />
          </div>
          <div
            aria-hidden={!flipped}
            className="flip-face flip-back absolute inset-0 flex flex-col overflow-hidden rounded-md border border-line bg-surface p-3.5 md:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="stamp border-olive-600 text-olive-600">{play.about.postmark}</span>
              <span
                aria-hidden
                className="grid size-12 place-items-center rounded-xs border border-dashed border-line-strong"
              >
                <StelarisMark size={26} />
              </span>
            </div>
            <p className="mt-3 font-display text-[0.9375rem] leading-snug text-ink italic md:mt-5 md:text-xl">
              {play.about.message}
            </p>
            <p className="mt-2 text-xs text-ink-2 md:mt-3 md:text-sm">— {play.about.from}</p>
            <div className="mt-auto flex flex-col gap-2 pt-3">
              <p className="border-b border-line pb-1 font-mono text-xs text-ink-2">{play.about.to}</p>
              <span aria-hidden className="block border-b border-line pb-3" />
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped((f) => !f)}
        className="inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold text-olive-600 transition-transform duration-(--dur-fast) ease-soft hover:bg-olive-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500 active:scale-[0.97] motion-reduce:active:scale-100"
      >
        <RotateCw
          aria-hidden
          className={cn('size-4 transition-[rotate] duration-[640ms] ease-soft', flipped && 'rotate-180')}
          strokeWidth={1.75}
        />
        {flipped ? play.about.flipBack : play.about.flip}
      </button>
    </>
  )
}
