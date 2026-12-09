import type { ReactNode } from 'react'
import { BentoGrid, BentoTile } from '../components/BentoTile'
import { AdvisoryAlert, CheckinAlert } from '../components/fragments/Alerts'
import { ItineraryList, SegmentedPreview } from '../components/fragments/Itinerary'
import { MiniMap } from '../components/fragments/MiniMap'
import { QuotePreview } from '../components/fragments/Quote'
import { SwipePreview } from '../components/fragments/Swipe'
import { TimelineStrip } from '../components/fragments/Timeline'
import { WalletList } from '../components/fragments/Wallet'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { Stamp } from '../components/Stamp'
import { demo, features } from '../content/copy'
import { cn } from '../lib/cn'
import { SECTION_IDS } from '../lib/links'
import { revealIndex, useReveal } from '../lib/useReveal'

/**
 * Features (LANDING_SPEC §3.5): six tiles, mixed sizes, each with a real UI fragment.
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
        <BentoTile data-reveal-item style={revealIndex(0)} as="article" className="col-span-4 flex flex-col md:col-span-6 xl:col-span-6 xl:row-span-2">
          <TileHeader title={t.itinerary.title} body={t.itinerary.body} />
          <Fragment className="mt-6 grid flex-1 gap-4 sm:grid-cols-2">
            <ItineraryList days={demo.itinerary.days.slice(0, 3)} />
            <div className="flex flex-col gap-3">
              <SegmentedPreview active={1} />
              <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-md border border-line sm:aspect-auto sm:min-h-56">
                <MiniMap label={demo.itinerary.mapLabel} className="absolute inset-0" />
                <Stamp tone="olive" className="absolute bottom-3 left-3 bg-surface">
                  {demo.itinerary.mapStamp}
                </Stamp>
              </div>
            </div>
          </Fragment>
        </BentoTile>

        {/* C · wallet · 1×2 */}
        <BentoTile data-reveal-item style={revealIndex(1)} as="article" className="col-span-4 flex flex-col md:col-span-3 md:row-span-2 xl:col-span-3">
          <TileHeader title={t.wallet.title} body={t.wallet.body} />
          <Fragment className="mt-5 flex flex-1 flex-col">
            <WalletList />
          </Fragment>
        </BentoTile>

        {/* D · timeline · 2×1 */}
        <BentoTile data-reveal-item style={revealIndex(2)} as="article" className="col-span-4 flex flex-col md:col-span-6 xl:col-span-6">
          <TileHeader title={t.timeline.title} body={t.timeline.body} />
          <Fragment className="mt-6">
            <TimelineStrip />
          </Fragment>
        </BentoTile>

        {/* B · swipe · 1×1 */}
        <BentoTile data-reveal-item style={revealIndex(3)} as="article" tone="paper" className="col-span-4 md:col-span-3 xl:col-span-3">
          <TileHeader title={t.swipe.title} body={t.swipe.body} />
          <Fragment className="mt-5">
            <SwipePreview />
          </Fragment>
        </BentoTile>

        {/* E · alerts · 1×1 */}
        <BentoTile data-reveal-item style={revealIndex(4)} as="article" className="col-span-4 md:col-span-3 xl:col-span-3">
          <TileHeader title={t.alerts.title} body={t.alerts.body} />
          <Fragment className="mt-5 flex flex-col gap-4">
            <CheckinAlert />
            <AdvisoryAlert />
          </Fragment>
        </BentoTile>

        {/* F · team · 2×1 */}
        <BentoTile data-reveal-item style={revealIndex(5)} as="article" tone="olive" className="col-span-4 md:col-span-6 xl:col-span-6">
          <TileHeader title={t.team.title} body={t.team.body} onDark />
          <Fragment className="mt-5">
            <QuotePreview />
          </Fragment>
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

/** UI fragments are illustrations of the product: hidden from assistive tech and not focusable. */
function Fragment({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div aria-hidden inert className={className}>
      {children}
    </div>
  )
}
