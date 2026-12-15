import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button, IconButton } from '../components/Button'
import { Container } from '../components/Section'
import { RovaiWordmarkInline } from '../components/RovaiMark'
import { Sheet } from '../components/Sheet'
import { BrandSwitch } from '../components/BrandSwitch'
import { SHOW_BRAND_SWITCH, cta, nav } from '../content/copy'
import { track } from '../lib/analytics'
import { RouteLine } from '../components/RouteLine'
import { cn } from '../lib/cn'
import { focusWaitlistForm } from '../lib/waitlistForm'
import { SECTION_IDS } from '../lib/links'

/**
 * Sticky nav (LANDING_SPEC §3.1). Transparent over the hero; after scroll it gets a blurred paper
 * background and a hairline. Desktop: links centered + "Join the waitlist". Mobile: mark, compact
 * "Join" and a menu that opens a full-height sheet.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const join = (location: string) => {
    track('cta_click', { location })
    setMenuOpen(false)
    // Let the sheet start closing before scrolling the page.
    window.setTimeout(() => focusWaitlistForm('hero', 'nav'), menuOpen ? 120 : 0)
  }

  return (
    <header className="sticky top-0 z-30">
      {/* Background layer fades in with opacity only (BRAND.md §11). */}
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 border-b border-line bg-paper/85 backdrop-blur-md transition-opacity duration-(--dur-base) ease-soft',
          scrolled ? 'opacity-100' : 'opacity-0',
        )}
      />
      {/* Reading progress (BRAND §11 scroll sequence): the dashed route under the nav draws itself as
          the page is read, and rubs out when scrolling back. CSS scroll-driven (.scroll-route). */}
      <div aria-hidden className="scroll-route pointer-events-none absolute inset-x-0 bottom-0 h-[2px]">
        <RouteLine className="block" />
      </div>
      <Container className="flex h-16 items-center justify-between gap-6">
        <a
          href={`#${SECTION_IDS.hero}`}
          aria-label={nav.home}
          className="-m-1 rounded-sm p-1 text-ink focus-visible:outline-2 focus-visible:outline-olive-500"
        >
          <RovaiWordmarkInline size={30} />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex h-10 items-center rounded-md px-3 text-sm font-medium text-ink-2 hover:bg-olive-50 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <Button className="hidden lg:inline-flex" onClick={() => join('nav')}>
            {cta.primary}
          </Button>
          <Button className="px-4 lg:hidden" onClick={() => join('nav_mobile')}>
            {cta.primaryShort}
          </Button>
          {SHOW_BRAND_SWITCH && <BrandSwitch />}
          <IconButton label={nav.menuOpen} className="lg:hidden" onClick={() => setMenuOpen(true)}>
            <Menu className="size-5" strokeWidth={1.5} />
          </IconButton>
        </div>
      </Container>

      <Sheet
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        side="full"
        title="Menu"
        titleHidden
        closeLabel={nav.menuClose}
        headerStart={<RovaiWordmarkInline className="text-ink" />}
      >
        <nav aria-label="Main">
          <ul className="flex flex-col border-t border-line">
            {nav.links.map((l) => (
              <li key={l.href} className="border-b border-line">
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-14 items-center font-display text-2xl font-[450] tracking-(--tracking-heading) text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button fullWidth className="mt-6" onClick={() => join('menu')}>
            {cta.primary}
          </Button>
        </nav>
      </Sheet>
    </header>
  )
}
