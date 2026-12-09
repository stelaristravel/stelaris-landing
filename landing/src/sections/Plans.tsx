import { Check } from 'lucide-react'
import { BentoTile } from '../components/BentoTile'
import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { Stamp } from '../components/Stamp'
import { SHOW_PLANNED_PRICES, cta, plans } from '../content/copy'
import { track } from '../lib/analytics'
import { cn } from '../lib/cn'
import { focusWaitlistForm } from '../lib/waitlistForm'
import { SECTION_IDS } from '../lib/links'
import { revealIndex, useReveal } from '../lib/useReveal'

/**
 * Plans (LANDING_SPEC §3.7). SHOW_PLANNED_PRICES (content/copy.ts) switches between planned prices
 * with a "Planned pricing" stamp, and features only with "Coming soon". Member is highlighted (olive-700).
 * Every button is "Join the waitlist": nothing can be purchased here.
 */
export function Plans() {
  const reveal = useReveal<HTMLDivElement>()
  return (
    <Section id={SECTION_IDS.plans} aria-labelledby="plans-title">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeader id="plans-title" title={plans.title} />
        <div className="flex max-w-[40ch] flex-col items-start gap-3 md:items-end md:text-right">
          <Stamp tone="sand">{SHOW_PLANNED_PRICES ? plans.stampPlanned : plans.stampSoon}</Stamp>
          <p className="text-base text-balance text-ink-2">{plans.note}</p>
        </div>
      </div>

      <div ref={reveal} className="mt-10 grid gap-3 md:mt-14 lg:grid-cols-3 lg:gap-4">
        {plans.cards.map((plan, i) => {
          const hi = plan.highlighted
          return (
            <BentoTile
              key={plan.key}
              data-reveal-item
              style={revealIndex(i)}
              as="article"
              tone={hi ? 'olive' : 'surface'}
              padding="lg"
              aria-labelledby={`plan-${plan.key}`}
              className="flex flex-col"
            >
              <h3 id={`plan-${plan.key}`} className={cn('text-2xl', hi ? 'text-white' : 'text-ink')}>
                {plan.name}
              </h3>

              {SHOW_PLANNED_PRICES ? (
                <p className="mt-4 flex flex-col gap-1">
                  <span
                    className={cn(
                      'font-display text-5xl font-[450] tracking-(--tracking-heading) tabular-nums lg:text-4xl xl:text-5xl',
                      hi ? 'text-white' : 'text-ink',
                    )}
                  >
                    {plan.price}
                  </span>
                  {/* Free keeps an empty line so the dividers line up across cards. */}
                  <span
                    aria-hidden={plan.key === 'free' || undefined}
                    className={cn('text-sm', hi ? 'text-olive-100' : 'text-ink-3', plan.key === 'free' && 'hidden lg:block')}
                  >
                    {plan.key !== 'free' ? plans.perMonth : ' '}
                  </span>
                </p>
              ) : (
                <Stamp tone={hi ? 'onDark' : 'ink'} className="mt-4 self-start">
                  {plans.stampSoon}
                </Stamp>
              )}

              <ul
                className={cn(
                  'mt-6 flex flex-1 flex-col gap-3 border-t pt-6',
                  hi ? 'border-white/15' : 'border-line',
                )}
              >
                {plan.items.map((item) => (
                  <li key={item} className={cn('flex items-start gap-3 text-base', hi ? 'text-white' : 'text-ink')}>
                    <Check
                      aria-hidden
                      className={cn('mt-1 size-4 shrink-0', hi ? 'text-olive-200' : 'text-olive-600')}
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={hi ? 'inverse' : plan.key === 'free' ? 'secondary' : 'primary'}
                fullWidth
                className="mt-8"
                onClick={() => {
                  track('cta_click', { location: `plans_${plan.key}` })
                  focusWaitlistForm('final', 'plans')
                }}
              >
                {cta.primary}
              </Button>
            </BentoTile>
          )
        })}
      </div>
    </Section>
  )
}
