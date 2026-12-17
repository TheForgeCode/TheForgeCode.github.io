import Link from 'next/link'
import { ArrowDown, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type ActionProps = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  icon?: 'arrow' | 'down' | 'none'
  external?: boolean
  download?: boolean
  className?: string
}

const variants = {
  primary: 'bg-foreground text-background hover:bg-signal-hi',
  outline: 'border border-line-strong text-foreground hover:border-signal-hi hover:text-signal-hi',
  ghost: 'text-subtle hover:text-foreground px-0',
}

const icons: Record<string, LucideIcon | null> = { arrow: ArrowUpRight, down: ArrowDown, none: null }

export function Action({
  href,
  children,
  variant = 'primary',
  icon = 'arrow',
  external,
  download,
  className,
}: ActionProps) {
  const Icon = icons[icon]
  const classes = cn(
    'group label-mono inline-flex h-12 items-center gap-3 px-5 text-xs font-medium transition-colors duration-300 ease-frame',
    variants[variant],
    className,
  )
  const content = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          className="size-3.5 transition-transform duration-300 ease-frame group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )
  if (external || download) {
    return (
      <a
        href={href}
        data-target
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        download={download || undefined}
      >
        {content}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  }
  return (
    <Link href={href} data-target className={classes}>
      {content}
    </Link>
  )
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  id,
}: {
  index: string
  label: string
  title: React.ReactNode
  description?: React.ReactNode
  id: string
}) {
  return (
    <header className="grid gap-8 border-t border-line pt-6 md:grid-cols-12 md:gap-10">
      <p className="label-mono flex items-center gap-3 text-faint md:col-span-3">
        <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
        <span>
          <span className="text-subtle">{index}</span> / {label}
        </span>
      </p>
      <div className="md:col-span-9">
        <h2
          id={id}
          className="text-balance-safe max-w-4xl text-4xl font-medium leading-[1.02] tracking-[-0.035em] md:text-6xl"
        >
          {title}
        </h2>
        {description && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-subtle">{description}</p>}
      </div>
    </header>
  )
}

export function Brackets({ className, tone = 'line' }: { className?: string; tone?: 'line' | 'signal' }) {
  const color = tone === 'signal' ? 'border-signal-hi' : 'border-line-strong'
  const c = cn('absolute size-3', color)
  return (
    <span aria-hidden="true" className={cn('pointer-events-none absolute inset-0', className)}>
      <span className={cn(c, 'left-0 top-0 border-l border-t')} />
      <span className={cn(c, 'right-0 top-0 border-r border-t')} />
      <span className={cn(c, 'bottom-0 left-0 border-b border-l')} />
      <span className={cn(c, 'bottom-0 right-0 border-b border-r')} />
    </span>
  )
}

export function TechList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-x-4 gap-y-1.5', className)} aria-label="Technologies">
      {items.map((item) => (
        <li key={item} className="label-mono text-faint">
          {item}
        </li>
      ))}
    </ul>
  )
}
