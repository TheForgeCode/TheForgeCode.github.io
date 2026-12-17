'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

type Section = { id: string; label: string }

type DialState = {
  progress: number
  active: number
  stops: number[]
}

/** Dial geometry: a circle centred on the viewport's right edge; only the left half is visible. */
const SIZE = 360
const C = SIZE / 2
const TRACK_R = 150
const TICK_R = 168
const START = 115
const SWEEP = 130

const angleFor = (t: number) => START + SWEEP * t
const point = (deg: number, r: number) => {
  const rad = (deg * Math.PI) / 180
  return { x: C + r * Math.cos(rad), y: C - r * Math.sin(rad) }
}
const arc = (from: number, to: number, r: number) => {
  const a = point(from, r)
  const b = point(to, r)
  const large = to - from > 180 ? 1 : 0
  return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 0 ${b.x} ${b.y}`
}

const pad = (n: number) => String(n).padStart(2, '0')

function useDialState(sections: readonly Section[]) {
  const [state, setState] = useState<DialState>({ progress: 0, active: -1, stops: [] })

  useEffect(() => {
    let raf = 0
    const measure = () => {
      raf = 0
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      const y = window.scrollY
      const probe = window.innerHeight * 0.4
      let active = -1
      const stops = sections.map((s, i) => {
        const el = document.getElementById(s.id)
        if (!el) return 0
        const rect = el.getBoundingClientRect()
        if (rect.top <= probe) active = i
        return Math.min(1, Math.max(0, (rect.top + y) / max))
      })
      if (y >= max - 2) active = sections.length - 1
      const progress = Math.min(1, Math.max(0, y / max))
      setState((prev) =>
        prev.active === active &&
        Math.abs(prev.progress - progress) < 0.0005 &&
        prev.stops.length === stops.length &&
        prev.stops.every((v, i) => Math.abs(v - stops[i]) < 0.001)
          ? prev
          : { progress, active, stops },
      )
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    const ro = new ResizeObserver(schedule)
    ro.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [sections])

  return state
}

function useGoTo() {
  return useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }, [])
}

export function SectionDial({ sections }: { sections: readonly Section[] }) {
  const { progress, active, stops } = useDialState(sections)
  const goTo = useGoTo()

  return (
    <>
      <DesktopDial sections={sections} progress={progress} active={active} stops={stops} goTo={goTo} />
      <MobileNavigator sections={sections} progress={progress} active={active} goTo={goTo} />
    </>
  )
}

type ViewProps = {
  sections: readonly Section[]
  progress: number
  active: number
  goTo: (id: string) => void
}

function DesktopDial({ sections, progress, active, stops, goTo }: ViewProps & { stops: number[] }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5)
  const needle = point(angleFor(progress), TRACK_R)
  const trackLength = (Math.PI * TRACK_R * SWEEP) / 180
  const inHero = active === -1

  return (
    <nav
      aria-label="Section dial"
      className={cn(
        'pointer-events-none fixed right-0 top-1/2 z-40 hidden translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 ease-frame xl:block',
        inHero ? 'opacity-50' : 'opacity-100',
      )}
      style={{ width: SIZE, height: SIZE }}
    >
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full" aria-hidden="true">
        <circle cx={C} cy={C} r={TICK_R + 8} fill="var(--background)" fillOpacity="0.55" />
        <g
          style={{ transform: `rotate(${-progress * 150}deg)`, transformOrigin: `${C}px ${C}px` }}
          stroke="var(--line-strong)"
          strokeWidth="1"
        >
          {ticks.map((deg) => {
            const a = point(deg, TICK_R)
            const b = point(deg, TICK_R + (deg % 30 === 0 ? 8 : 4))
            return <line key={deg} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
          })}
        </g>
        <path d={arc(START, START + SWEEP, TRACK_R)} fill="none" stroke="var(--line)" strokeWidth="1" />
        <path
          d={arc(START, START + SWEEP, TRACK_R)}
          fill="none"
          stroke="var(--signal)"
          strokeWidth="1.5"
          strokeDasharray={trackLength}
          strokeDashoffset={trackLength * (1 - progress)}
        />
        <circle cx={needle.x} cy={needle.y} r="3.5" fill="var(--ember)" />
        <circle cx={needle.x} cy={needle.y} r="8" fill="none" stroke="var(--ember)" strokeOpacity="0.4" />
      </svg>

      <ol className="pointer-events-auto">
        {sections.map((s, i) => {
          const p = point(angleFor(stops[i] ?? i / (sections.length - 1)), TRACK_R)
          const isActive = i === active
          return (
            <li key={s.id} className="absolute" style={{ left: p.x, top: p.y }}>
              <button
                type="button"
                onClick={() => goTo(s.id)}
                aria-label={`${pad(i + 1)} ${s.label}`}
                aria-current={isActive ? 'location' : undefined}
                className="group absolute -left-3.5 -top-3.5 flex size-7 items-center justify-center rounded-full"
              >
                <span
                  className={cn(
                    'block rounded-full border transition-all duration-500 ease-frame',
                    isActive
                      ? 'size-2.5 border-signal-hi bg-signal-hi'
                      : 'size-2 border-line-strong bg-background group-hover:border-signal-hi',
                  )}
                />
                <span
                  className={cn(
                    'label-mono absolute left-8 whitespace-nowrap transition-colors duration-300',
                    isActive ? 'text-foreground' : 'text-faint group-hover:text-subtle',
                  )}
                >
                  {pad(i + 1)}
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <div
        className="absolute flex flex-col items-end gap-1 text-right"
        style={{ right: C + 18, top: C, transform: 'translateY(-50%)' }}
        aria-live="polite"
      >
        <span className="font-mono text-3xl font-medium tabular-nums tracking-tight text-foreground">
          {inHero ? '00' : pad(active + 1)}
        </span>
        <span className="label-mono text-subtle">{inHero ? 'Index' : sections[active].label}</span>
        <span className="label-mono tabular-nums text-faint">{Math.round(progress * 100)}%</span>
      </div>
    </nav>
  )
}

function MobileNavigator({ sections, progress, active, goTo }: ViewProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const r = 9
  const circumference = 2 * Math.PI * r
  const visible = active >= 0 || open

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <div
      ref={rootRef}
      className={cn(
        'fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-all duration-500 ease-frame xl:hidden',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <div className="w-full max-w-xs">
        {open && (
          <ol
            id="mobile-section-list"
            className="mb-2 overflow-hidden rounded-md border border-line bg-surface/95 backdrop-blur-md"
          >
            {sections.map((s, i) => (
              <li key={s.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    goTo(s.id)
                  }}
                  aria-current={i === active ? 'location' : undefined}
                  className={cn(
                    'flex h-12 w-full items-center gap-4 px-4 text-left',
                    i === active ? 'text-foreground' : 'text-subtle',
                  )}
                >
                  <span className="label-mono text-faint">{pad(i + 1)}</span>
                  <span className="text-sm font-medium">{s.label}</span>
                  {i === active && <span className="ml-auto size-1.5 rounded-full bg-ember" aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ol>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-section-list"
          className="flex h-12 w-full items-center gap-3 rounded-full border border-line bg-background/85 pl-2 pr-4 backdrop-blur-md"
        >
          <svg viewBox="0 0 24 24" className="size-8 -rotate-90" aria-hidden="true">
            <circle cx="12" cy="12" r={r} fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
            <circle
              cx="12"
              cy="12"
              r={r}
              fill="none"
              stroke="var(--signal-hi)"
              strokeWidth="1.5"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
            />
          </svg>
          <span className="label-mono text-faint">{active >= 0 ? pad(active + 1) : '00'}</span>
          <span className="text-sm font-medium">{active >= 0 ? sections[active].label : 'Index'}</span>
          <span className="sr-only">, open section navigator</span>
          <ChevronUp
            className={cn('ml-auto size-4 text-faint transition-transform', open ? 'rotate-0' : 'rotate-180')}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  )
}
