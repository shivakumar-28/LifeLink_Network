import { cn } from '@/utils/cn'

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'flex h-12 w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-900 transition-all duration-200 placeholder:text-gray-400',
        'focus:border-red-500 focus:outline-none focus:shadow-[0_0_0_3px_rgba(239,68,68,0.15),0_0_0_1px_rgba(239,68,68,0.3)]',
        'disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-gray-50',
        className
      )}
      {...props}
    />
  )
}
