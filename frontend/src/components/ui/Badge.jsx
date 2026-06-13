import { cn } from '@/utils/cn'

const variants = {
  default: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
  success: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
  organ: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
  emergency: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
  outline: 'border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300',
  gold: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
}

export function Badge({ className, variant = 'default', children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
