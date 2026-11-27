import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/global/lib/cn'
import { ArrowCircle, type ArrowTone } from './ArrowCircle'

const VARIANTS: Record<string, { pill: string; arrow: ArrowTone }> = {
  dark: { pill: 'bg-sx-ink text-white hover:bg-sx-forest', arrow: 'mint' },
  brand: { pill: 'bg-sx-brand text-white hover:bg-sx-forest', arrow: 'light' },
  light: { pill: 'bg-white text-sx-ink hover:bg-sx-sand', arrow: 'brand' },
  outline: { pill: 'border border-current text-current hover:bg-sx-ink/5', arrow: 'dark' },
}

export type PillVariant = 'dark' | 'brand' | 'light' | 'outline'

type Props = {
  href: string
  children: ReactNode
  variant?: PillVariant
  className?: string
  onClick?: () => void
}

/** Rounded call-to-action with the round arrow badge on the right. The site's standard button-link. */
export function PillLink({ href, children, variant = 'dark', className, onClick }: Props) {
  const v = VARIANTS[variant]
  const classes = cn(
    'group inline-flex items-center justify-between gap-5 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-semibold transition-colors sm:text-base',
    v.pill,
    className,
  )
  // Group-site guides under /invest are outside this app: a plain link loads them, where next/link would add
  // the base path again (/invest/invest/…).
  if (isGroupPath(href))
    return (
      <a href={href} onClick={onClick} className={classes}>
        {children}
        <ArrowCircle tone={v.arrow} size="sm" />
      </a>
    )
  return (
    <Link href={href} onClick={onClick} className={classes}>
      {children}
      <ArrowCircle tone={v.arrow} size="sm" />
    </Link>
  )
}

/**
 * A group-site page written with its full address under /invest (e.g. /invest/how-it-works, one of the guides
 * the group site keeps). Other paths stay in this app; those that repeat a plan page redirect to it.
 */
function isGroupPath(href: string) {
  return href.startsWith('/invest/')
}
