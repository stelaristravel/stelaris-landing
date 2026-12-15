import { ArrowLeft, ChevronDown, FileClock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BrandSwitch } from '../components/BrandSwitch'
import { buttonClasses } from '../components/Button'
import { RovaiWordmarkInline } from '../components/RovaiMark'
import { Container } from '../components/Section'
import { Stamp } from '../components/Stamp'
import { CONTACT_EMAIL, SHOW_BRAND_SWITCH, a11y, brand, legal, nav, type LegalPageKey } from '../content/copy'
import { cn } from '../lib/cn'
import { ROUTES, mailto } from '../lib/links'
import { Footer } from '../sections/Footer'

const PAGES = Object.keys(legal.pages) as LegalPageKey[]

/** "Who can use Rovai" → "who-can-use-rovai" */
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const sectionsOf = (page: LegalPageKey) =>
  legal.pages[page].sections.map((s, i) => ({ ...s, n: i + 1, id: slug(s.title) }))

type Section = ReturnType<typeof sectionsOf>[number]

/**
 * Legal pages: /terms, /privacy, /cookies (LANDING_SPEC §6). Layout modeled on Stripe's legal center:
 * a sidebar of documents with this page's sections nested under the current one, a last-updated
 * line, a summary box and numbered sections in one reading column. The wording is Rovai's own draft:
 * marked "Draft — pending legal review" and kept out of search results (noindex).
 */
export default function LegalPage({ page }: { page: LegalPageKey }) {
  const doc = legal.pages[page]
  const sections = sectionsOf(page)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${doc.title} — ${brand.name}`
    // The prerendered HTML already has the tag (scripts/prerender.mjs); add it only if it is missing.
    const robots = document.querySelector('meta[name="robots"]') ? null : document.createElement('meta')
    if (robots) {
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.appendChild(robots)
    }
    if (!window.location.hash) window.scrollTo(0, 0)
    return () => {
      document.title = previousTitle
      robots?.remove()
    }
  }, [doc.title])

  // "On this page": mark the section being read (the last heading above the top third of the screen).
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const headings = sectionsOf(page)
      .map((s) => document.getElementById(s.id))
      .filter((h): h is HTMLElement => h !== null)
    const update = () => {
      const line = window.innerHeight / 3
      const passed = headings.filter((h) => h.getBoundingClientRect().top <= line)
      setActive((passed.at(-1) ?? headings[0])?.id ?? null)
    }
    const io = new IntersectionObserver(update, { rootMargin: '0px 0px -60% 0px' })
    headings.forEach((h) => io.observe(h))
    return () => io.disconnect()
  }, [page])

  const tocLink = (s: Section, roomy = false) => (
    <a
      href={`#${s.id}`}
      aria-current={active === s.id ? 'location' : undefined}
      className={cn(
        'flex gap-2 rounded-sm py-1.5 text-sm leading-snug text-ink-3 transition-colors duration-(--dur-fast) hover:text-ink',
        'focus-visible:outline-2 focus-visible:outline-olive-500 aria-[current=location]:font-medium aria-[current=location]:text-olive-600',
        roomy && 'py-2.5',
      )}
    >
      <span className="w-5 shrink-0 font-mono text-xs leading-5 tabular-nums">{s.n}.</span>
      <span>{s.title}</span>
    </a>
  )

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {a11y.skipToContent}
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-sm">
        <Container className="flex h-16 items-center justify-between gap-4">
          <a
            href={ROUTES.home}
            aria-label={nav.home}
            className="inline-flex rounded-sm text-ink focus-visible:outline-2 focus-visible:outline-olive-500"
          >
            <RovaiWordmarkInline />
          </a>
          <div className="flex items-center gap-1.5">
            <a href={ROUTES.home} className={buttonClasses('ghost', false, SHOW_BRAND_SWITCH ? '' : '-mr-3')}>
              <ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} />
              {/* Phones: arrow only, so the brand switch fits; the label stays for screen readers. */}
              <span className="sr-only sm:not-sr-only">{legal.back}</span>
            </a>
            {SHOW_BRAND_SWITCH && <BrandSwitch />}
          </div>
        </Container>
      </header>

      <Container className="grid gap-8 py-10 md:py-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:py-20">
        {/* The legal documents; on desktop the current one lists its sections underneath. */}
        <aside className="min-w-0 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto lg:pb-6">
          <nav aria-label={legal.navLabel}>
            <p className="text-sm font-semibold text-ink">{legal.navLabel}</p>
            <ul className="mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-0.5 lg:overflow-visible">
              {PAGES.map((key) => {
                const current = key === page
                return (
                  <li key={key} className="shrink-0">
                    <a
                      href={`/${key}`}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'inline-flex h-11 items-center rounded-full border px-4 text-sm whitespace-nowrap transition-colors duration-(--dur-fast)',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500',
                        'lg:flex lg:h-auto lg:rounded-md lg:border-0 lg:px-3 lg:py-2',
                        current
                          ? 'border-olive-600 bg-olive-600 font-medium text-white lg:bg-olive-50 lg:text-olive-700'
                          : 'border-line bg-surface text-ink-2 hover:text-ink lg:bg-transparent lg:hover:bg-sunken',
                      )}
                    >
                      {legal.pages[key].title}
                    </a>
                    {current && (
                      <ol aria-label={legal.onThisPage} className="mt-1 mb-3 hidden pl-3 lg:block">
                        {sections.map((s) => (
                          <li key={s.id}>{tocLink(s)}</li>
                        ))}
                      </ol>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
        </aside>

        <main id="main" className="min-w-0">
          <article className="max-w-[42rem]">
            <Stamp tone="warning" icon={<FileClock aria-hidden className="size-3.5" strokeWidth={1.75} />}>
              {legal.draftNotice}
            </Stamp>
            <h1 className="mt-6 text-4xl text-balance md:text-5xl lg:text-6xl">{doc.title}</h1>
            <p className="mt-6 text-base text-ink">
              <strong className="font-semibold">{legal.lastUpdatedLabel}</strong> {legal.lastUpdated}
            </p>

            <section aria-labelledby="summary-title" className="mt-8 rounded-lg border border-line bg-surface p-6 md:p-8">
              <h2 id="summary-title" className="text-2xl">
                {legal.summaryTitle}
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {doc.summary.map((point) => (
                  <li key={point} className="flex gap-3 text-base text-ink-2">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-olive-500" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-sm text-ink-3">{legal.draftNote}</p>
            </section>

            {/* Phones and tablets: the sections list folds into one control above the text. */}
            <details className="group mt-8 rounded-lg border border-line bg-surface lg:hidden">
              <summary className="flex h-12 cursor-pointer list-none items-center justify-between rounded-lg px-5 text-base font-medium text-ink focus-visible:outline-2 focus-visible:outline-olive-500 [&::-webkit-details-marker]:hidden">
                {legal.onThisPage}
                <ChevronDown
                  aria-hidden
                  className="size-4 text-ink-3 transition-transform duration-(--dur-base) ease-(--ease-soft) group-open:rotate-180"
                  strokeWidth={1.75}
                />
              </summary>
              <ol className="border-t border-line px-5 py-2">
                {sections.map((s) => (
                  <li key={s.id}>{tocLink(s, true)}</li>
                ))}
              </ol>
            </details>

            <div className="mt-12 flex flex-col gap-12 md:mt-16">
              {sections.map((s) => (
                <section key={s.id} aria-labelledby={s.id}>
                  <h2 id={s.id} className="scroll-mt-24 text-2xl text-balance md:text-3xl">
                    <span className="text-ink-3">{s.n}.</span> {s.title}
                  </h2>
                  {s.paras.map((p) => (
                    <p key={p} className="mt-4 text-base leading-relaxed text-pretty text-ink-2 md:text-lg">
                      {p}
                    </p>
                  ))}
                  {'items' in s && (
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {s.items.map((item) => (
                        <li key={item} className="flex gap-3 text-base leading-relaxed text-ink-2 md:text-lg">
                          <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-olive-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <section aria-labelledby="contact-title" className="border-t border-line pt-10">
                <h2 id="contact-title" className="text-2xl md:text-3xl">
                  {legal.contactTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-2 md:text-lg">
                  {legal.contactLead}{' '}
                  <a
                    href={mailto(CONTACT_EMAIL)}
                    className="font-medium text-olive-600 underline decoration-olive-200 underline-offset-4 hover:decoration-olive-600"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        </main>
      </Container>
      <Footer />
    </>
  )
}
