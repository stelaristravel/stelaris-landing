import { FileSearch, Mail, StickyNote, type LucideIcon } from 'lucide-react'
import { RouteLine } from '../components/RouteLine'
import { RovaiMark } from '../components/RovaiMark'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { problem } from '../content/copy'
import { cn } from '../lib/cn'

const icons: LucideIcon[] = [Mail, StickyNote, FileSearch]
// The three tiles sit slightly askew, like loose papers; the closing line sits straight.
const tilts = ['sm:-rotate-[1.5deg]', 'sm:rotate-[1deg] sm:translate-y-3', 'sm:-rotate-[0.75deg]']

/** Problem band (LANDING_SPEC §3.3): one heading, three small tiles, one closing line. */
export function Problem() {
  return (
    <Section aria-labelledby="problem-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <SectionHeader id="problem-title" title={problem.title} className="lg:col-span-5" />
        <div className="lg:col-span-7">
          <ul className="grid gap-3 sm:grid-cols-3">
            {problem.items.map((item, i) => {
              const Icon = icons[i]
              return (
                <li
                  key={item}
                  className={cn(
                    'flex items-start gap-3 rounded-lg border border-line bg-surface p-5 sm:flex-col sm:gap-6',
                    tilts[i],
                  )}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sunken text-ink-2">
                    <Icon aria-hidden className="size-[18px]" strokeWidth={1.5} />
                  </span>
                  <p className="pt-1.5 text-base text-ink sm:pt-0">{item}</p>
                </li>
              )
            })}
          </ul>
          <p className="mt-8 flex items-center gap-3 sm:mt-10">
            <RovaiMark size={28} />
            <RouteLine className="w-10 shrink-0" />
            <span className="font-display text-2xl font-[450] tracking-(--tracking-heading) text-olive-600">
              {problem.closing}
            </span>
          </p>
        </div>
      </div>
    </Section>
  )
}
