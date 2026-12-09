import { RouteCurve } from '../components/RouteLine'
import { RovaiMark } from '../components/RovaiMark'
import { Section } from '../components/Section'
import { WaitlistInline } from '../components/WaitlistInline'
import { finalCta } from '../content/copy'
import { FINAL_EMAIL_ID, SECTION_IDS } from '../lib/links'

/**
 * Final CTA band (LANDING_SPEC §3.11): full-width olive-700 tile, radius xl, white text,
 * dashed route line motif, and the inline waitlist form again (white input on olive).
 */
export function FinalCTA() {
  return (
    <Section id={SECTION_IDS.join} aria-labelledby="final-title">
      <div className="relative isolate overflow-hidden rounded-xl bg-olive-700 px-6 py-12 text-white md:px-12 md:py-16 lg:px-16 lg:py-20">
        <RouteCurve className="pointer-events-none absolute right-0 bottom-6 -z-10 hidden h-56 w-[55%] lg:block" />
        <RovaiMark
          size={56}
          className="pointer-events-none absolute top-8 right-8 -z-10 hidden text-olive-200/60 md:block"
        />
        <h2 id="final-title" className="max-w-[16ch] text-4xl text-white md:text-5xl">
          {finalCta.title}
        </h2>
        <WaitlistInline source="final" inputId={FINAL_EMAIL_ID} tone="onDark" className="mt-8" />
      </div>
    </Section>
  )
}
