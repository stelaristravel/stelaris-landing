import { Suspense, type ReactNode } from 'react'
import { FloatingJoin } from './components/FloatingJoin'
import { SHOW_REVIEWS, a11y } from './content/copy'
import { About } from './sections/About'
import { FAQ } from './sections/FAQ'
import { Features } from './sections/Features'
import { FinalCTA } from './sections/FinalCTA'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { HowItWorks } from './sections/HowItWorks'
import { Nav } from './sections/Nav'
import { Plans } from './sections/Plans'
import { Problem } from './sections/Problem'
import { Reviews } from './sections/Reviews'
import { Trust } from './sections/Trust'
import { TwoWays } from './sections/TwoWays'

/**
 * A hydration boundary. Each section below the hero sits in its own Suspense boundary, so React
 * hydrates them one at a time and yields to the browser in between, instead of hydrating the
 * whole page (and its interactive demos) in one long task. Nothing here suspends; the markup is
 * the same with or without it.
 */
function Later({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>
}

/** The landing page: sections in LANDING_SPEC §3 order. Section spacing 64 / 96 / 120px. */
export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {a11y.skipToContent}
      </a>
      <Nav />
      <main id="main" className="flex flex-col gap-16 md:gap-24 lg:gap-30">
        <Hero />
        <Later>
          <Problem />
        </Later>
        <Later>
          <HowItWorks />
        </Later>
        <Later>
          <Features />
        </Later>
        <Later>
          <TwoWays />
        </Later>
        {SHOW_REVIEWS && (
          <Later>
            <Reviews />
          </Later>
        )}
        <Later>
          <Plans />
        </Later>
        <Later>
          <About />
        </Later>
        <Later>
          <Trust />
        </Later>
        <Later>
          <FAQ />
        </Later>
        <Later>
          <FinalCTA />
        </Later>
      </main>
      <Footer />
      <FloatingJoin />
    </>
  )
}
