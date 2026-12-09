import { Check } from 'lucide-react'
import { BentoTile } from '../components/BentoTile'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { Stamp } from '../components/Stamp'
import { twoWays } from '../content/copy'

/**
 * Two ways to travel (LANDING_SPEC §3.6): self-service (Free) vs. with Rovai (Member), side by side.
 * The Member tile carries a light olive tint; Plans (§3.7) keeps the solid olive highlight.
 */
export function TwoWays() {
  const ways = [
    { ...twoWays.self, tone: 'surface' as const, stampTone: 'ink' as const },
    { ...twoWays.withRovai, tone: 'tint' as const, stampTone: 'sand' as const },
  ]
  return (
    <Section aria-labelledby="two-ways-title">
      <SectionHeader id="two-ways-title" title={twoWays.title} />
      <div className="relative mt-10 grid gap-3 md:mt-14 md:grid-cols-2 md:gap-4">
        {ways.map((w) => (
          <BentoTile key={w.title} as="article" tone={w.tone} padding="lg">
            <Stamp tone={w.stampTone}>{w.plan}</Stamp>
            <h3 className="mt-5 text-2xl md:text-3xl">{w.title}</h3>
            <ul className="mt-6 flex flex-col gap-3">
              {w.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-ink">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-olive-600" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </BentoTile>
        ))}
        {/* "or" marker on the seam between the two tiles */}
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 hidden size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper font-display text-lg text-ink-2 italic md:grid"
        >
          {twoWays.or}
        </span>
      </div>
    </Section>
  )
}
