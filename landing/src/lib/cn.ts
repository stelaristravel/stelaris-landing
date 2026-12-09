import { extendTailwindMerge } from 'tailwind-merge'

/**
 * Tailwind-aware class merge: later classes win over earlier conflicting ones,
 * so a caller's `className` can override a component default (e.g. `absolute` over `relative`).
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      // Brand type scale steps declared in brand/tokens.css.
      'font-size': [{ text: ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl'] }],
    },
  },
})

export function cn(...parts: Array<string | false | null | undefined>) {
  return twMerge(parts.filter(Boolean).join(' '))
}
