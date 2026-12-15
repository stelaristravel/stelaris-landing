import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { TextReveal } from './TextReveal'

/**
 * Section heading block (BRAND.md §5): Fraunces 450, −0.02em, sentence case, balanced.
 * No eyebrow by default. `stamp` exists only for the places LANDING_SPEC asks for one
 * (e.g. §3.8 "Who we are"); don't add it elsewhere.
 * To set one accent word in italic, pass the title as JSX: <>Made by <em>someone</em>…</>.
 */
type SectionHeaderProps = {
  title: ReactNode
  lead?: ReactNode
  stamp?: ReactNode
  as?: 'h2' | 'h3'
  id?: string
  align?: 'start' | 'center'
  size?: 'md' | 'lg'
  tone?: 'default' | 'onDark'
  className?: string
}

export function SectionHeader({
  title,
  lead,
  stamp,
  as: Heading = 'h2',
  id,
  align = 'start',
  size = 'lg',
  tone = 'default',
  className,
}: SectionHeaderProps) {
  const onDark = tone === 'onDark'
  return (
    <div className={cn('flex flex-col gap-4', align === 'center' && 'items-center text-center', className)}>
      {stamp && <div className="flex">{stamp}</div>}
      <TextReveal
        as={Heading}
        id={id}
        mode="scroll"
        variant="words"
        stagger={48}
        duration={860}
        className={cn(
          'max-w-[22ch] [&_em]:italic',
          size === 'lg' ? 'text-3xl md:text-4xl lg:text-5xl' : 'text-2xl md:text-3xl',
          onDark ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </TextReveal>
      {lead && (
        <TextReveal
          as="p"
          mode="scroll"
          variant="block"
          delay={160}
          className={cn('max-w-[60ch] text-lg', onDark ? 'text-olive-50' : 'text-ink-2')}
        >
          {lead}
        </TextReveal>
      )}
    </div>
  )
}
