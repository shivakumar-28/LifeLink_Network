import { cn } from '@/utils/cn'

const variants = {
  default:
    'gradient-primary text-white shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:brightness-110 hover:scale-[1.02]',
  auth: 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100',
  outline:
    'border-2 border-red-500 text-red-600 hover:bg-red-50 hover:scale-[1.02] dark:hover:bg-red-950/50 dark:text-red-400',
  ghost: 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300',
  secondary:
    'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700',
  emergency:
    'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/30 animate-pulse hover:animate-none',
  glass: 'glass text-gray-900 dark:text-white hover:bg-white/90',
  google:
    'border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 hover:scale-[1.02] active:scale-[0.98]',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-[52px] px-6 text-base font-semibold',
  icon: 'h-10 w-10',
}

export function Button({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
