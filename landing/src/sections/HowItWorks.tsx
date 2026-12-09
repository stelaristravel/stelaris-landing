import { RouteLine, StepMarker } from '../components/RouteLine'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { howItWorks } from '../content/copy'
import { SECTION_IDS } from '../lib/links'
import { revealIndex, useReveal } from '../lib/useReveal'

/**
 * How it works (LANDING_SPEC §3.4): four steps joined by the dashed route line,
 * horizontal from lg, vertical below. The sequence is real, so numbers carry information.
 */
export function HowItWorks() {
  const last = howItWorks.steps.length - 1
  const reveal = useReveal<HTMLOListElement>()
  return (
    <Section id={SECTION_IDS.how} aria-labelledby="how-title">
      <SectionHeader id="how-title" title={howItWorks.title} />
      <ol ref={reveal} className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-4 lg:gap-8">
        {howItWorks.steps.map((step, i) => (
          <li key={step.title} data-reveal-item style={revealIndex(i)} className="relative flex gap-5 lg:flex-col lg:gap-6">
            {i < last && (
              <>
                {/* vertical connector to the next step (mobile/tablet) */}
                <RouteLine orientation="vertical" className="absolute top-12 -bottom-6 left-[19px] lg:hidden" />
                {/* horizontal connector across the gap to the next marker (desktop) */}
                <RouteLine className="absolute top-5 right-[-1.5rem] left-12 hidden lg:block" />
              </>
            )}
            <StepMarker n={i + 1} state="current" />
            <div className="pt-1.5 lg:pt-0">
              <h3 className="text-xl md:text-2xl">{step.title}</h3>
              <p className="mt-2 max-w-[34ch] text-base text-ink-2">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
