import { Bell, CloudSun, ShieldCheck, X, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { play } from '../../content/copy'
import { cn } from '../../lib/cn'
import { DemoButton, Switch } from './ui'

type Key = (typeof play.alerts.rows)[number]['key']
const icons: Record<Key, LucideIcon> = { checkin: Bell, weather: CloudSun, advisory: ShieldCheck }

/**
 * Features tile E, interactive: turn each kind of alert on or off, then send a test. The test
 * arrives like a push notification at the top of the tile (the next enabled kind each time) and
 * leaves by itself after a few seconds; hovering it keeps it (Sonner: pause the timer while read).
 */
export function AlertsDemo() {
  const [on, setOn] = useState<Record<Key, boolean>>({ checkin: true, weather: true, advisory: true })
  const [toast, setToast] = useState<{ key: Key | 'off'; n: number } | null>(null)
  const [leaving, setLeaving] = useState(false)
  const turn = useRef(0)
  const timer = useRef(0)
  const hovered = useRef(false)

  const clear = () => {
    clearTimeout(timer.current)
  }
  const dismiss = () => {
    clear()
    setLeaving(true)
    timer.current = window.setTimeout(() => {
      setToast(null)
      setLeaving(false)
    }, 180)
  }
  const arm = () => {
    clear()
    timer.current = window.setTimeout(() => {
      if (!hovered.current) dismiss()
    }, 4000)
  }
  useEffect(() => () => clearTimeout(timer.current), [])

  const test = () => {
    const enabled = play.alerts.rows.map((r) => r.key).filter((k) => on[k])
    const key: Key | 'off' = enabled.length ? enabled[turn.current++ % enabled.length] : 'off'
    setLeaving(false)
    setToast((t) => ({ key, n: (t?.n ?? 0) + 1 }))
    arm()
  }

  const sample = toast && toast.key !== 'off' ? play.alerts.samples[toast.key] : null
  const ToastIcon = toast && toast.key !== 'off' ? icons[toast.key] : Bell

  return (
    <div className="relative flex flex-col gap-3">
      <ul className="flex flex-col gap-3">
        {play.alerts.rows.map((r) => {
          const Icon = icons[r.key]
          return (
            <li key={r.key} className="flex items-center gap-3">
              <span
                className={cn(
                  'grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-(--dur-base)',
                  on[r.key] ? 'bg-olive-50 text-olive-600' : 'bg-sunken text-ink-3',
                )}
              >
                <Icon aria-hidden className="size-[18px]" strokeWidth={1.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn('block text-sm font-medium', on[r.key] ? 'text-ink' : 'text-ink-3')}>
                  {r.title}
                </span>
                <span className="block truncate text-xs text-ink-3">{r.meta}</span>
              </span>
              <Switch checked={on[r.key]} onChange={(v) => setOn((s) => ({ ...s, [r.key]: v }))} label={r.title} />
            </li>
          )
        })}
      </ul>
      <DemoButton
        variant="ghost"
        onClick={test}
        className="-ml-3 self-start"
        icon={<Bell aria-hidden className="size-4" strokeWidth={1.5} />}
      >
        {play.alerts.test}
      </DemoButton>

      {/* The notification. Exit (180ms) is faster than the arrival (380ms). */}
      <div aria-live="polite" className="pointer-events-none absolute inset-x-0 -top-2 z-10">
        {toast && (
          <div
            key={toast.n}
            onPointerEnter={() => {
              hovered.current = true
              clear()
            }}
            onPointerLeave={() => {
              hovered.current = false
              arm()
            }}
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-lg border border-line bg-surface/95 p-3 shadow-(--shadow-overlay) backdrop-blur-sm',
              leaving ? 'opacity-0 transition-[opacity,translate] duration-150 ease-soft -translate-y-1' : 'notify-now',
            )}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-olive-600 text-white">
              <ToastIcon aria-hidden className="size-4" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-ink">{sample ? sample.title : play.alerts.allOff}</span>
                {sample && <span className="shrink-0 font-mono text-[0.6875rem] text-ink-3">{play.alerts.now}</span>}
              </span>
              {sample && <span className="block text-xs text-ink-2">{sample.body}</span>}
            </span>
            <button
              type="button"
              aria-label={play.alerts.dismiss}
              onClick={dismiss}
              className="relative -m-1 grid size-7 shrink-0 place-items-center rounded-full text-ink-3 before:absolute before:-inset-2 before:content-[''] hover:bg-sunken hover:text-ink focus-visible:outline-2 focus-visible:outline-olive-500"
            >
              <X aria-hidden className="size-4" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
