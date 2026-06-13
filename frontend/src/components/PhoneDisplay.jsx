import { Phone } from 'lucide-react'
import { normalizeIndianPhone, toIndianTelUri } from '@/utils/phoneIN'
import { cn } from '@/utils/cn'

/** Read-only formatted Indian phone with optional tel link */
export function PhoneDisplay({ number, className, link = true, iconClassName }) {
  const formatted = normalizeIndianPhone(number)

  if (link) {
    return (
      <a
        href={toIndianTelUri(number)}
        className={cn('inline-flex items-center gap-1.5 font-medium hover:text-red-600 dark:hover:text-red-400 transition-colors', className)}
      >
        <Phone className={cn('h-4 w-4 shrink-0 text-red-500', iconClassName)} />
        {formatted}
      </a>
    )
  }

  return <span className={cn('font-medium', className)}>{formatted}</span>
}
