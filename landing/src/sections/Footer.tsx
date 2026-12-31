import { Mail } from 'lucide-react'
import { Container } from '../components/Section'
import { StelarisWordmarkInline } from '../components/StelarisMark'
import { TextReveal } from '../components/TextReveal'
import { CONTACT_EMAIL, SOCIAL_LINKS, brand, footer, nav } from '../content/copy'
import { SECTION_IDS, mailto } from '../lib/links'

/**
 * Footer (LANDING_SPEC §3.12): mark + tagline, links, contact email, social links, copyright.
 * Social links with an empty href (not provided yet) are not rendered.
 */
export function Footer() {
  const socials = SOCIAL_LINKS.filter((s) => s.href)
  const link =
    'inline-flex min-h-11 items-center text-base text-ink-2 hover:text-ink underline-offset-4 hover:underline md:min-h-9'

  return (
    <footer className="mt-16 border-t border-line md:mt-24 lg:mt-30">
      <Container className="grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-12 lg:col-span-5">
          <a
            href={`/#${SECTION_IDS.hero}`}
            aria-label={nav.home}
            className="inline-flex rounded-sm text-ink focus-visible:outline-2 focus-visible:outline-olive-500"
          >
            <StelarisWordmarkInline />
          </a>
          <TextReveal
            as="p"
            mode="scroll"
            variant="block"
            delay={80}
            className="mt-4 font-display text-xl font-[450] tracking-(--tracking-heading) text-ink-2 italic"
          >
            {brand.tagline}
          </TextReveal>
        </div>

        <nav aria-label={footer.navLabel} className="md:col-span-7 lg:col-span-4">
          <ul className="grid grid-flow-col grid-rows-5 gap-x-6">
            {footer.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-5 lg:col-span-3">
          <p className="font-mono text-xs tracking-(--tracking-stamp) text-ink-3 uppercase">{footer.contactLabel}</p>
          <a href={mailto(CONTACT_EMAIL)} className={`${link} gap-2`}>
            <Mail aria-hidden className="size-4" strokeWidth={1.5} />
            {CONTACT_EMAIL}
          </a>
          {socials.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className={link} aria-label={footer.socialLabel(s.label)}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
      <Container>
        <div className="flex flex-col gap-2 border-t border-line py-6 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <p>
            {footer.creditLead}{' '}
            <a
              href={footer.creditHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-2 underline decoration-line-strong underline-offset-4 transition-colors duration-(--dur-fast) hover:text-ink hover:decoration-ink"
            >
              {footer.creditName}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  )
}
