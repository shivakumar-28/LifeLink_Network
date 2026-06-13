import { cn } from '@/utils/cn'

export function Progress({ value = 0, className, indicatorClassName }) {
  return (
    <div className={cn('h-2.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800', className)}>
      <div
        className={cn('h-full rounded-full gradient-primary transition-all duration-700', indicatorClassName)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}
