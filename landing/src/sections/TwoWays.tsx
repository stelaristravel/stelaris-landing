import { useReveal } from '../lib/useReveal'
import { ArrowDown, Check } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { Chip } from '../components/Chip'
import { BentoTile } from '../components/BentoTile'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { Stamp } from '../components/Stamp'
import { play, twoWays } from '../content/copy'
import { cn } from '../lib/cn'
import { PLAN_FOCUS_EVENT, SECTION_IDS } from '../lib/links'

/**
 * Two ways to travel (LANDING_SPEC §3.6): self-service (Free) vs. with Rovai (Member), side by side.
 * The Member tile carries a light olive tint; Plans (§3.7) keeps the solid olive highlight.
 *
 * v1.1, interactive: "Which sounds like you?" picks one way. The chosen tile steps forward with a
 * "Your fit" stamp, the other one steps back, and a link takes you to that plan in Plans (which
 * rings the card). Choosing again deselects.
 */
export function TwoWays() {
  const reveal = useReveal<HTMLDivElement>()
  const [pick, setPick] = useState<Way | null>(null)
  const ways = [
    { key: 'self' as const, planKey: 'free', ...twoWays.self, tone: 'surface' as const, stampTone: 'ink' as const },
    {
      key: 'withStelaris' as const,
      planKey: 'member',
      ...twoWays.withStelaris,
      tone: 'tint' as const,
      stampTone: 'sand' as const,
    },
  ]
  const chosen = ways.find((w) => w.key === pick)

  const seePlan = (planKey: string) => {
    document.getElementById(SECTION_IDS.plans)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => window.dispatchEvent(new CustomEvent(PLAN_FOCUS_EVENT, { detail: planKey })), 450)
  }

  return (
    <Section aria-labelledby="two-ways-title">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader id="two-ways-title" title={twoWays.title} />
        <div role="group" aria-label={play.twoWays.question} className="flex flex-col gap-2">
          <p className="text-sm text-ink-2">{play.twoWays.question}</p>
          <div className="flex flex-wrap gap-2">
            {ways.map((w) => (
              <Chip key={w.key} selected={pick === w.key} onClick={() => setPick((p) => (p === w.key ? null : w.key))}>
                {w.key === 'self' ? play.twoWays.self : play.twoWays.withStelaris}
              </Chip>
            ))}
          </div>
        </div>
      </div>
      {/* Moment: the two ways come in from opposite sides and meet at "or". */}
      <div ref={reveal} className="relative mt-10 grid gap-3 md:mt-14 md:grid-cols-2 md:gap-4">
        {ways.map((w, i) => {
          const isPick = pick === w.key
          const dimmed = pick !== null && !isPick
          return (
            <div key={w.title} className={i === 0 ? 'rv-side rv-side-l' : 'rv-side rv-side-r [--d:90ms]'}>
              <BentoTile
                as="article"
                tone={w.tone}
                wash={i === 0 ? 'sand' : 'olive'}
                padding="lg"
                className={cn(
                  'lift h-full',
                  isPick && 'z-[1] scale-[1.01] shadow-(--shadow-overlay) ring-2 ring-olive-500',
                  dimmed && 'scale-[0.985]',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <Stamp tone={w.stampTone}>{w.plan}</Stamp>
                  {isPick && (
                    <Stamp tone="success" icon={<Check className="size-3" strokeWidth={2.25} />} className="stamp-in">
                      {play.twoWays.fit}
                    </Stamp>
                  )}
                </div>
                <h3 className="mt-5 text-2xl md:text-3xl">{w.title}</h3>
                <ul className="mt-6 flex flex-col gap-3">
                  {w.items.map((item, j) => (
                    <li
                      key={`${item}-${isPick}`}
                      className={cn('flex items-start gap-3 text-base text-ink', isPick && 'swap-in')}
                      style={{ '--d': `${j * 50}ms` } as CSSProperties}
                    >
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-olive-600" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </BentoTile>
            </div>
          )
        })}
        {/* "or" marker on the seam between the two tiles */}
        <span
          aria-hidden
          className="rv-pop absolute top-1/2 left-1/2 z-[2] hidden size-11 [--d:360ms] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper font-display text-lg text-ink-2 italic md:grid"
        >
          {twoWays.or}
        </span>
      </div>
      <div aria-live="polite" className="mt-5 min-h-11">
        {chosen && (
          <button
            key={chosen.key}
            type="button"
            onClick={() => seePlan(chosen.planKey)}
            className="swap-in group/see inline-flex h-11 items-center gap-2 rounded-md text-base font-semibold text-olive-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500"
          >
            {play.twoWays.seePlan(chosen.plan)}
            <ArrowDown
              aria-hidden
              className="size-4 transition-[translate] duration-(--dur-base) ease-soft group-hover/see:translate-y-0.5"
              strokeWidth={1.75}
            />
          </button>
        )}
      </div>
    </Section>
  )
}

type Way = 'self' | 'withStelaris'
