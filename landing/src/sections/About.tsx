import { BentoTile, Postcard } from '../components/BentoTile'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { Stamp } from '../components/Stamp'
import { SHOW_BUILT_WITH, about } from '../content/copy'
import { SECTION_IDS } from '../lib/links'

/**
 * About (LANDING_SPEC §3.8): who created Rovai and why. 2-column bento: Paz's photo in a postcard
 * frame (placeholder until she sends it) and the story. Copy is a placeholder (BRAND §13.5).
 */
export function About() {
  return (
    <Section id={SECTION_IDS.about} aria-labelledby="about-title">
      <div className="grid gap-3 md:grid-cols-12 md:gap-4">
        <BentoTile tone="sunken" radius="xl" className="flex items-center justify-center p-6 md:col-span-5 md:p-8 lg:p-12">
          <Postcard alt={about.photoAlt} pendingLabel={about.photoPending} aspect="4 / 5" className="w-full max-w-[13rem] md:max-w-[20rem]" />
        </BentoTile>
        <BentoTile as="article" radius="xl" padding="lg" className="order-first flex flex-col justify-center md:order-none md:col-span-7 lg:p-12">
          <SectionHeader
            id="about-title"
            stamp={<Stamp tone="ink">{about.stamp}</Stamp>}
            title={about.title}
            size="lg"
          />
          <p className="mt-6 max-w-[60ch] text-lg text-ink-2">{about.body}</p>
          {SHOW_BUILT_WITH && <p className="mt-8 text-sm text-ink-3">{about.builtWith}</p>}
        </BentoTile>
      </div>
    </Section>
  )
}
