import { Layers, LockKeyhole, UsersRound, type LucideIcon } from 'lucide-react'
import { Section } from '../components/Section'
import { SectionHeader } from '../components/SectionHeader'
import { trust } from '../content/copy'

const icons: LucideIcon[] = [Layers, UsersRound, LockKeyhole]

/**
 * Why Rovai (LANDING_SPEC §3.9): a trust strip of three cells in one hairline frame.
 * No certifications, partners or user counts that don't exist yet.
 */
export function Trust() {
  return (
    <Section aria-labelledby="trust-title">
      <SectionHeader id="trust-title" title={trust.title} size="md" />
      <ul className="mt-8 grid divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
        {trust.items.map((item, i) => {
          const Icon = icons[i]
          return (
            <li key={item.title} className="flex flex-col gap-4 p-6 md:p-8">
              <span className="grid size-10 place-items-center rounded-full bg-olive-50 text-olive-600">
                <Icon aria-hidden className="size-5" strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 max-w-[36ch] text-base text-ink-2">{item.body}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
