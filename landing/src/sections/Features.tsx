import { BentoGrid, BentoTile } from '../components/BentoTile'
import { AlertsDemo } from '../components/demos/AlertsDemo'
import { ItineraryDemo } from '../components/demos/ItineraryDemo'
import { QuoteDemo } from '../components/demos/QuoteDemo'
import { SwipeDeck } from '../components/demos/SwipeDeck'
import { TimelineDemo } from '../components/demos/TimelineDemo'
import { WalletDemo } from '../components/demos/WalletDemo'
import { Demo } from '../components/demos/ui'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { features, play } from '../content/copy'
import { cn } from '../lib/cn'
import { SECTION_IDS } from '../lib/links'
import { revealIndex, useReveal } from '../lib/useReveal'

/**
 * Features (LANDING_SPEC §3.5): six tiles, mixed sizes, each with a working demo of the product
 * (v1.1: every fragment can be used: pick days, scan, swipe, toggle alerts, approve a quote).
 * Desktop (12 cols):  A A C B / A A C E / D D F F   (A 2×2 · C 1×2 · B, E 1×1 · D, F 2×1)
 * Tablet (6 cols):    A / C B·E / D / F       Mobile: one column, A first.
 */
export function Features() {
  const reveal = useReveal<HTMLDivElement>()
  const t = features.tiles
  return (
    <Section id={SECTION_IDS.features} aria-labelledby="features-title">
      <SectionHeader id="features-title" title={features.title} />
      <BentoGrid ref={reveal} className="mt-10 grid-flow-dense md:mt-14 lg:grid-cols-6 xl:grid-cols-12">
        {/* A · itinerary · 2×2 */}
        <BentoTile
          data-reveal-item
          style={revealIndex(0)}
          as="article"
          wash="olive"
          className="sl-tile tile-hover col-span-4 flex flex-col md:col-span-6 xl:col-span-6 xl:row-span-2"
        >
          <TileHeader title={t.itinerary.title} body={t.itinerary.body} />
          <Demo label={play.demoLabel(t.itinerary.title)} className="mt-6 flex flex-1 flex-col">
            <ItineraryDemo />
          </Demo>
        </BentoTile>

        {/* C · wallet · 1×2 */}
        <BentoTile
          data-reveal-item
          style={revealIndex(1)}
          as="article"
          wash="sand"
          className="sl-tile tile-hover col-span-4 flex flex-col md:col-span-3 md:row-span-2 xl:col-span-3"
        >
          <TileHeader title={t.wallet.title} body={t.wallet.body} />
          <Demo label={play.demoLabel(t.wallet.title)} className="mt-5 flex flex-1 flex-col">
            <WalletDemo />
          </Demo>
        </BentoTile>

        {/* D · timeline · 2×1 */}
        <BentoTile
          data-reveal-item
          style={revealIndex(2)}
          as="article"
          wash="mist"
          className="sl-tile tile-hover col-span-4 flex flex-col md:col-span-6 xl:col-span-6"
        >
          <TileHeader title={t.timeline.title} body={t.timeline.body} />
          <Demo label={play.demoLabel(t.timeline.title)} className="mt-6">
            <TimelineDemo />
          </Demo>
        </BentoTile>

        {/* B · swipe · 1×1 */}
        <BentoTile
          data-reveal-item
          style={revealIndex(3)}
          as="article"
          tone="paper"
          wash="slate"
          className="sl-tile tile-hover col-span-4 md:col-span-3 xl:col-span-3"
        >
          <TileHeader title={t.swipe.title} body={t.swipe.body} />
          <Demo label={play.demoLabel(t.swipe.title)} className="mt-5">
            <SwipeDeck />
          </Demo>
        </BentoTile>

        {/* E · alerts · 1×1 */}
        <BentoTile
          data-reveal-item
          style={revealIndex(4)}
          as="article"
          wash="clay"
          className="sl-tile tile-hover col-span-4 md:col-span-3 xl:col-span-3"
        >
          <TileHeader title={t.alerts.title} body={t.alerts.body} />
          <Demo label={play.demoLabel(t.alerts.title)} className="mt-5">
            <AlertsDemo />
          </Demo>
        </BentoTile>

        {/* F · team · 2×1 */}
        <BentoTile
          data-reveal-item
          style={revealIndex(5)}
          as="article"
          tone="olive"
          wash="dark"
          className="sl-tile tile-hover col-span-4 md:col-span-6 xl:col-span-6"
        >
          <TileHeader title={t.team.title} body={t.team.body} onDark />
          <Demo label={play.demoLabel(t.team.title)} className="mt-5">
            <QuoteDemo />
          </Demo>
        </BentoTile>
      </BentoGrid>
    </Section>
  )
}

function TileHeader({ title, body, onDark = false }: { title: string; body: string; onDark?: boolean }) {
  return (
    <header>
      <h3 className={cn('text-xl md:text-2xl', onDark ? 'text-white' : 'text-ink')}>{title}</h3>
      <p className={cn('mt-2 max-w-[44ch] text-base', onDark ? 'text-olive-50' : 'text-ink-2')}>{body}</p>
    </header>
  )
}
