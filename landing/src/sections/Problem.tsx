import { useState, type CSSProperties } from 'react'
import {
  CalendarRange,
  FileSearch,
  Mail,
  ShieldCheck,
  Shuffle,
  Sparkles,
  StickyNote,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '../components/Button'
import { RouteLine } from '../components/RouteLine'
import { StelarisMark } from '../components/StelarisMark'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { play, problem } from '../content/copy'
import { useReveal } from '../lib/useReveal'
import { cn } from '../lib/cn'

const icons: LucideIcon[] = [Mail, StickyNote, FileSearch]
const fixIcons: LucideIcon[] = [Wallet, CalendarRange, ShieldCheck]
// The three tiles sit slightly askew, like loose papers; the closing line sits straight.
const tilts = ['sm:-rotate-[1.5deg]', 'sm:rotate-[1deg] sm:translate-y-3', 'sm:-rotate-[0.75deg]']
// Where each paper starts its fall (it settles at its own tilt above).
const drops = ['5deg', '-4deg', '3deg']
const paperWashes = ['tile-wash tile-wash-sand', 'tile-wash tile-wash-clay', 'tile-wash tile-wash-slate']

/**
 * Problem band (LANDING_SPEC §3.3): one heading, three small tiles, one closing line.
 * v1.1, interactive: "Put it all in Rovai" straightens the loose papers, turns each problem into
 * its answer (same icon slot, olive) and back again. Rotation and position transition (320ms,
 * ease-soft); the text swaps with a short blur so it reads as one change.
 */
export function Problem() {
  const reveal = useReveal<HTMLDivElement>()
  const [tidy, setTidy] = useState(false)
  return (
    <Section aria-labelledby="problem-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <SectionHeader id="problem-title" title={problem.title} className="lg:col-span-5" />
        {/* Moment: the three papers are dropped on the table one by one, then the answer is drawn in. */}
        <div ref={reveal} className="lg:col-span-7">
          <ul aria-live="polite" className="grid gap-3 sm:grid-cols-3">
            {problem.items.map((item, i) => {
              const Icon = tidy ? fixIcons[i] : icons[i]
              return (
                <li
                  key={item}
                  className={cn(
                    'rv-drop relative flex items-start gap-3 overflow-hidden rounded-lg border p-5 sm:flex-col sm:gap-6',
                    'transition-[rotate,translate,border-color,background-color] duration-(--dur-slow) ease-soft',
                    paperWashes[i],
                    tidy ? 'border-olive-200 bg-surface' : cn('paper-lift border-line bg-surface', tilts[i]),
                  )}
                  style={
                    {
                      '--d': `${i * 110}ms`,
                      '--drop-from': drops[i],
                      transitionDelay: `${i * 60}ms`,
                    } as CSSProperties
                  }
                >
                  <span
                    key={`${tidy}-icon`}
                    className={cn(
                      'swap-in grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-(--dur-base)',
                      tidy ? 'bg-olive-50 text-olive-600' : 'bg-sunken text-ink-2',
                    )}
                    style={{ '--d': `${i * 60 + 80}ms` } as CSSProperties}
                  >
                    <Icon aria-hidden className="size-[18px]" strokeWidth={1.5} />
                  </span>
                  <p
                    key={`${tidy}-text`}
                    className="swap-in pt-1.5 text-base text-ink sm:pt-0"
                    style={{ '--d': `${i * 60 + 120}ms` } as CSSProperties}
                  >
                    {tidy ? play.problem.fixes[i] : item}
                  </p>
                </li>
              )
            })}
          </ul>
          <div className="rv-rise mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 [--d:440ms] sm:mt-10">
            <p className="flex items-center gap-3">
              <StelarisMark
                size={28}
                className={cn('transition-[rotate] duration-[640ms] ease-soft', tidy && 'rotate-[360deg]')}
              />
              <RouteLine className="rv-draw-x w-10 shrink-0 [--d:560ms]" />
              <span className="font-display text-2xl font-[450] tracking-(--tracking-heading) text-olive-600">
                {problem.closing}
              </span>
            </p>
            <Button
              variant={tidy ? 'secondary' : 'primary'}
              aria-pressed={tidy}
              onClick={() => setTidy((t) => !t)}
              leadingIcon={
                tidy ? (
                  <Shuffle aria-hidden className="size-4" strokeWidth={1.75} />
                ) : (
                  <Sparkles aria-hidden className="size-4" strokeWidth={1.75} />
                )
              }
            >
              {tidy ? play.problem.mess : play.problem.tidy}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
