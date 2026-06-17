import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'

export function Select({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  variant = 'default',
  className,
  id,
  required,
  disabled,
}) {
  const isOrgan = variant === 'organ'

  return (
    <div className="relative">
      <select
        id={id}
        required={required}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'flex h-12 w-full appearance-none rounded-xl border bg-white px-4 py-2 pr-10 text-sm font-medium transition-all duration-200 cursor-pointer',
          'focus:outline-none focus:shadow-[0_0_0_4px_rgba(239,68,68,0.12)]',
          'disabled:cursor-not-allowed disabled:opacity-60',
          !value && 'text-gray-400',
          isOrgan
            ? 'border-purple-200 hover:border-purple-300 focus:border-purple-500'
            : 'border-gray-200 hover:border-gray-300 focus:border-red-500',
          className
        )}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={typeof opt === 'string' ? opt : opt.value} value={typeof opt === 'string' ? opt : opt.value}>
            {typeof opt === 'string' ? opt : opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className={cn(
          'pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2',
          isOrgan ? 'text-purple-500' : 'text-gray-400'
        )}
      />
    </div>
  )
}
