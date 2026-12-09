import type { CSSProperties } from 'react'
import { BentoTile, Postcard } from '../components/BentoTile'
import { CheckinAlert } from '../components/fragments/Alerts'
import { ItineraryScreen } from '../components/fragments/Itinerary'
import { WalletRow } from '../components/fragments/Wallet'
import { PhoneFrame } from '../components/PhoneFrame'
import { RouteLine } from '../components/RouteLine'
import { Container } from '../components/Section'
import { Stamp } from '../components/Stamp'
import { WaitlistInline } from '../components/WaitlistInline'
import { demo, hero } from '../content/copy'
import { photos } from '../content/photos'
import { HERO_EMAIL_ID, SECTION_IDS } from '../lib/links'
import { revealIndex } from '../lib/useReveal'

/**
 * Hero (LANDING_SPEC §3.2): bento composition on paper grain.
 * Left: stamp, H1, sub, inline waitlist form, proof line.
 * Right: collage of real UI fragments: phone (itinerary), postcard photo, passport row, check-in alert.
 * Mobile: one phone tile + 2 small tiles under the form; the postcard is dropped.
 */
export function Hero() {
  const [lead, accent, tail] = splitAccent(hero.title, 'calm')
  const passport = demo.wallet.docs[0]

  return (
    <section id={SECTION_IDS.hero} aria-labelledby="hero-title" className="paper-grain -mt-16 pt-16">
      <Container className="grid items-center gap-10 pt-8 pb-4 md:pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-16 lg:pb-8">
        {/* Copy + form */}
        <div className="flex flex-col items-start lg:col-span-6 lg:pr-4">
          <Stamp className="enter">{hero.stamp}</Stamp>
          <h1
            id="hero-title"
            className="enter-rise mt-6 max-w-[14ch] text-[2.5rem] leading-[1.04] md:text-5xl xl:text-6xl"
            style={revealIndex(1)}
          >
            {lead}
            <em className="italic">{accent}</em>
            {tail}
          </h1>
          <p className="enter-rise mt-6 max-w-[52ch] text-lg text-ink-2" style={revealIndex(2)}>
            {hero.sub}
          </p>
          <div className="enter mt-8 w-full" style={revealIndex(3)}>
            <WaitlistInline source="hero" inputId={HERO_EMAIL_ID} />
          </div>
          <p className="enter mt-6 flex items-center gap-3 text-sm font-medium text-ink-2" style={revealIndex(4)}>
            <RouteLine className="w-8" />
            {hero.proof}
          </p>
        </div>

        {/* Collage */}
        {/* The collage enters as one piece, after the headline has started (BRAND.md §11). */}
        <div
          className="enter grid grid-cols-1 gap-3 md:grid-cols-[1.1fr_1fr] lg:col-span-6"
          style={{ '--delay': '120ms', '--rise': '8px' } as CSSProperties}
        >
          <BentoTile
            tone="sunken"
            radius="xl"
            padding="none"
            className="h-[23rem] md:row-span-2 md:h-auto md:min-h-[26rem]"
          >
            {/* Out of flow so the grid rows follow the postcard; the tile clips the phone's lower half. */}
            <div className="absolute inset-x-0 top-7 flex justify-center">
              <PhoneFrame label={demo.phoneLabel} width={236}>
                <ItineraryScreen />
              </PhoneFrame>
            </div>
          </BentoTile>

          <Postcard
            src={photos.santorini.src}
            srcSet={photos.santorini.srcSet}
            sizes="(min-width: 1024px) 240px, 50vw"
            width={photos.santorini.width}
            height={photos.santorini.height}
            alt={hero.postcard.alt}
            aspect="4 / 5"
            loading="lazy"
            className="hidden self-start md:block"
            stamp={
              <Stamp tone="sand" tilt>
                {hero.postcard.stamp}
              </Stamp>
            }
          />

          <BentoTile padding="none" className="flex items-center p-4">
            <CheckinAlert newDot />
          </BentoTile>

          <BentoTile padding="none" className="px-4 py-2 md:col-span-2">
            <WalletRow doc={passport} />
          </BentoTile>
        </div>
      </Container>
    </section>
  )
}

/** Splits a title around one accent word so it can be set in italic (BRAND.md §5). */
function splitAccent(title: string, word: string): [string, string, string] {
  const i = title.indexOf(word)
  if (i < 0) return [title, '', '']
  return [title.slice(0, i), word, title.slice(i + word.length)]
}
