import type { CSSProperties } from 'react'
import { BentoTile, Postcard } from '../components/BentoTile'
import { CheckinAlert } from '../components/fragments/Alerts'
import { OrbitScene } from '../components/OrbitScene'
import { RouteLine } from '../components/RouteLine'
import { StelarisMark } from '../components/StelarisMark'
import { Container } from '../components/Section'
import { Stamp } from '../components/Stamp'
import { TextReveal } from '../components/TextReveal'
import { WaitlistInline } from '../components/WaitlistInline'
import { hero } from '../content/copy'
import { photos } from '../content/photos'
import { HERO_EMAIL_ID, SECTION_IDS } from '../lib/links'

/**
 * Hero (LANDING_SPEC §3.2, v1.1 "orbit" layout): centered copy and waitlist form on paper grain,
 * then the itinerary phone with a tilted ring of trip cards turning around it (OrbitScene).
 * Wide screens add two pinned notes beside the headline (a check-in alert and a postcard), each
 * joined to the ring by a dashed route line, and a circular stamp that turns slowly.
 * Mobile: copy, form, then the phone and ring (the ring runs off both edges).
 */
export function Hero() {
  const [lead, accent, tail] = splitAccent(hero.title, 'calm')
  // "Every trip, kept" / "in one calm place." — the break only from sm up.
  const breakAt = lead.indexOf(' in ')

  return (
    <section
      id={SECTION_IDS.hero}
      aria-labelledby="hero-title"
      className="paper-grain relative -mt-16 overflow-hidden pt-16"
    >
      <Container className="relative">
        {/* Pinned notes (xl+). Decorative repeats of the demo shown in the orbit. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
          <div className="hero-note hero-note-l absolute top-[11.5rem] left-6 w-[15rem]">
            <div className="hero-float">
              <BentoTile padding="none" className="p-4">
                <CheckinAlert newDot pingDelay="1400ms" />
              </BentoTile>
            </div>
            <HeroWire side="left" />
          </div>

          <div className="hero-badge absolute top-10 right-10 size-[6.5rem]">
            <svg viewBox="0 0 100 100" className="hero-badge-turn absolute inset-0 text-olive-600">
              <defs>
                <path id="hero-badge-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" />
              </defs>
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
              <text className="font-mono text-[9px] tracking-[0.22em] uppercase" fill="currentColor">
                <textPath href="#hero-badge-circle" textLength="236">
                  {hero.badge}
                </textPath>
              </text>
            </svg>
            <span className="absolute inset-0 grid place-items-center">
              <StelarisMark size={30} />
            </span>
          </div>

          <div className="hero-note hero-note-r absolute top-[15rem] right-14 w-[10.5rem]">
            <div className="hero-float hero-float-b">
              <Postcard
                src={photos.santorini.src}
                srcSet={photos.santorini.srcSet}
                sizes="168px"
                width={photos.santorini.width}
                height={photos.santorini.height}
                alt=""
                aspect="4 / 5"
                loading="lazy"
                stamp={
                  <Stamp tone="sand" tilt>
                    {hero.postcard.stamp}
                  </Stamp>
                }
              />
            </div>
            <HeroWire side="right" />
          </div>
        </div>

        {/* Copy + form */}
        <div className="relative z-10 mx-auto flex max-w-[46rem] flex-col items-center pt-10 text-center md:pt-12 xl:pt-10">
          <Stamp className="enter">{hero.stamp}</Stamp>
          <TextReveal
            as="h1"
            id="hero-title"
            mode="mount"
            variant="words"
            delay={60}
            stagger={55}
            duration={920}
            className="mt-6 text-[2.625rem] leading-[1.04] text-balance md:text-6xl xl:text-[4.5rem]"
          >
            {breakAt > 0 ? (
              <>
                {lead.slice(0, breakAt)}
                <br className="hidden sm:block" /> {lead.slice(breakAt + 1)}
              </>
            ) : (
              lead
            )}
            <em className="italic">{accent}</em>
            {tail}
          </TextReveal>
          <TextReveal
            as="p"
            mode="mount"
            variant="block"
            delay={300}
            duration={840}
            className="mt-5 max-w-[50ch] text-lg text-ink-2"
          >
            {hero.sub}
          </TextReveal>
          <div
            className="enter mt-8 flex w-full justify-center text-left"
            style={{ '--delay': '420ms' } as CSSProperties}
          >
            <WaitlistInline source="hero" inputId={HERO_EMAIL_ID} />
          </div>
          {/* Proof line: under the form; on wide screens it moves to the lower-left corner. */}
          <p
            className="enter mt-5 flex items-center gap-3 text-sm font-medium text-ink-2 xl:hidden"
            style={{ '--delay': '520ms' } as CSSProperties}
          >
            <RouteLine className="w-8" />
            {hero.proof}
            <RouteLine className="w-8" />
          </p>
        </div>
      </Container>

      {/* The phone and its ring. Settles back as the page moves on (.sl-out). */}
      <div className="relative">
        <div className="sl-out mt-4 xl:mt-2">
          <OrbitScene />
        </div>
        <div className="hero-corner absolute bottom-28 left-[max(2rem,calc(50%-35rem))] hidden max-w-[13rem] xl:block">
          <RouteLine className="w-8" />
          <p className="mt-3 text-[0.9375rem] leading-snug text-ink-2">{hero.proof}</p>
        </div>
      </div>
    </section>
  )
}

/** Dashed route from a pinned note down to the ring, with a small traveller running along it. */
function HeroWire({ side }: { side: 'left' | 'right' }) {
  const d = side === 'left' ? 'M20 2 C 20 140, 90 250, 250 300' : 'M150 2 C 150 110, 110 190, 2 230'
  return (
    <svg
      className={`hero-wire absolute top-full mt-1 ${side === 'left' ? 'left-6' : 'right-6'}`}
      width={side === 'left' ? 256 : 156}
      height={side === 'left' ? 306 : 236}
      fill="none"
      style={{ '--wire-delay': side === 'left' ? '1.6s' : '2.6s' } as CSSProperties}
    >
      <path d={d} className="hero-wire-base" />
      <path d={d} pathLength={100} className="hero-wire-pulse" />
      <circle cx={side === 'left' ? 250 : 2} cy={side === 'left' ? 300 : 230} r="3.5" className="hero-wire-pin" />
    </svg>
  )
}

/** Splits a title around one accent word so it can be set in italic (BRAND.md §5). */
function splitAccent(title: string, word: string): [string, string, string] {
  const i = title.indexOf(word)
  if (i < 0) return [title, '', '']
  return [title.slice(0, i), word, title.slice(i + word.length)]
}
