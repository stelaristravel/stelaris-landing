import { ArrowLeft, FileClock } from 'lucide-react'
import { useEffect } from 'react'
import { buttonClasses } from '../components/Button'
import { RovaiWordmarkInline } from '../components/RovaiMark'
import { Container } from '../components/Section'
import { Stamp } from '../components/Stamp'
import { CONTACT_EMAIL, a11y, brand, legal, nav, type LegalPageKey } from '../content/copy'
import { ROUTES, mailto } from '../lib/links'
import { Footer } from '../sections/Footer'

/**
 * Legal placeholder pages: /terms, /privacy, /cookies (LANDING_SPEC §6).
 * Marked "Draft — pending legal review" and kept out of search results (noindex) until the real
 * text exists. They only list what each page will cover; no legal wording is invented here.
 */
export default function LegalPage({ page }: { page: LegalPageKey }) {
  const { title, covers } = legal.pages[page]

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} — ${brand.name}`
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    window.scrollTo(0, 0)
    return () => {
      document.title = previousTitle
      robots.remove()
    }
  }, [title])

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {a11y.skipToContent}
      </a>
      <header className="border-b border-line">
        <Container className="flex h-16 items-center justify-between gap-4">
          <a
            href={ROUTES.home}
            aria-label={nav.home}
            className="inline-flex rounded-sm text-ink focus-visible:outline-2 focus-visible:outline-olive-500"
          >
            <RovaiWordmarkInline />
          </a>
          <a href={ROUTES.home} className={buttonClasses('ghost', false, '-mr-3')}>
            <ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} />
            <span>{legal.back}</span>
          </a>
        </Container>
      </header>

      <main id="main">
        <Container className="py-16 md:py-24">
          <article className="max-w-[42rem]">
            <Stamp tone="warning" icon={<FileClock aria-hidden className="size-3.5" strokeWidth={1.75} />}>
              {legal.draftNotice}
            </Stamp>
            <h1 className="mt-6 text-4xl md:text-5xl">{title}</h1>
            <p className="mt-6 text-lg text-ink-2">{legal.intro}</p>

            <h2 className="mt-12 text-2xl">{legal.coversTitle}</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {covers.map((item) => (
                <li key={item} className="py-3.5 text-base text-ink">
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-10 text-base text-ink-2">
              {legal.contactLead}{' '}
              <a
                href={mailto(CONTACT_EMAIL)}
                className="font-medium text-olive-600 underline decoration-olive-200 underline-offset-4 hover:decoration-olive-600"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  )
}
