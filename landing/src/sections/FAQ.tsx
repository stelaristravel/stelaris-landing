import { Accordion } from '../components/Accordion'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { TextReveal } from '../components/TextReveal'
import { CONTACT_EMAIL, faq } from '../content/copy'
import { track } from '../lib/analytics'
import { SECTION_IDS, mailto } from '../lib/links'

/** FAQ (LANDING_SPEC §3.10): six-item accordion. Answers are drafts pending Paz's confirmation. */
export function FAQ() {
  return (
    <Section id={SECTION_IDS.faq} aria-labelledby="faq-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeader id="faq-title" title={faq.title} />
          <TextReveal
            as="p"
            mode="scroll"
            variant="block"
            delay={160}
            className="mt-4 max-w-[34ch] text-base text-ink-2"
          >
            {faq.contactLead}{' '}
            <a
              href={mailto(CONTACT_EMAIL)}
              className="font-medium text-olive-600 underline decoration-olive-200 underline-offset-4 hover:decoration-olive-600"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </TextReveal>
        </div>
        <Accordion
          className="lg:col-span-8"
          items={faq.items.map((f) => ({ question: f.q, answer: f.a }))}
          onOpen={(item) => track('faq_open', { question: item.question })}
        />
      </div>
    </Section>
  )
}
