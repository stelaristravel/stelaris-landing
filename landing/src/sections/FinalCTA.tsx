import { useReveal } from '../lib/useReveal'
import { RouteCurve } from '../components/RouteLine'
import { StelarisMark } from '../components/StelarisMark'
import { Section } from '../components/Section'
import { TextReveal } from '../components/TextReveal'
import { WaitlistInline } from '../components/WaitlistInline'
import { finalCta } from '../content/copy'
import { FINAL_EMAIL_ID, SECTION_IDS } from '../lib/links'

/**
 * Final CTA band (LANDING_SPEC §3.11): full-width olive-700 tile, radius xl, white text,
 * dashed route line motif, and the inline waitlist form again (white input on olive).
 */
export function FinalCTA() {
  const reveal = useReveal<HTMLDivElement>()
  return (
    <Section id={SECTION_IDS.join} aria-labelledby="final-title">
      {/* Moment: the route is drawn across the band toward the pin, and the mark is stamped. */}
      <div
        ref={reveal}
        className="sl-band relative isolate overflow-hidden rounded-xl bg-olive-700 shadow-(--shadow-tile-dark) px-6 py-12 text-white md:px-12 md:py-16 lg:px-16 lg:py-20"
      >
        <RouteCurve className="rv-draw-x pointer-events-none absolute [animation-duration:900ms] [--d:200ms] right-0 bottom-6 -z-10 hidden h-56 w-[55%] lg:block" />
        <StelarisMark
          size={56}
          className="rv-stamp pointer-events-none absolute top-8 right-8 -z-10 hidden text-olive-200/60 [--d:700ms] md:block"
        />
        <TextReveal
          as="h2"
          id="final-title"
          mode="scroll"
          variant="words"
          stagger={50}
          duration={900}
          className="max-w-[16ch] text-4xl text-white md:text-5xl"
        >
          {finalCta.title}
        </TextReveal>
        <WaitlistInline source="final" inputId={FINAL_EMAIL_ID} tone="onDark" className="rv-rise mt-8 [--d:120ms]" />
      </div>
    </Section>
  )
}
