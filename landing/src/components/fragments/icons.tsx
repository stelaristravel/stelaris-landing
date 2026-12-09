import {
  BadgeCheck,
  BookUser,
  MapPin,
  Plane,
  Sailboat,
  ShieldCheck,
  Sunset,
  Ticket,
  UtensilsCrossed,
  Wine,
  type LucideIcon,
} from 'lucide-react'

/** Icon keys used by the demo data in content/copy.ts. Lucide, 1.5px stroke (BRAND.md §8). */
export const fragmentIcons: Record<string, LucideIcon> = {
  plane: Plane,
  sunset: Sunset,
  sail: Sailboat,
  food: UtensilsCrossed,
  wine: Wine,
  pin: MapPin,
  passport: BookUser,
  boarding: Ticket,
  id: BadgeCheck,
  insurance: ShieldCheck,
}

/** Leading icon in a tinted circle (BRAND.md §8 list row). */
export function IconCircle({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const Icon = fragmentIcons[name] ?? MapPin
  return (
    <span
      className={
        size === 'md'
          ? 'grid size-9 shrink-0 place-items-center rounded-full bg-olive-50 text-olive-600'
          : 'grid size-7 shrink-0 place-items-center rounded-full bg-olive-50 text-olive-600'
      }
    >
      <Icon className={size === 'md' ? 'size-[18px]' : 'size-3.5'} strokeWidth={1.5} />
    </span>
  )
}
