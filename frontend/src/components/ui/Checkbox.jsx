import { cn } from '@/utils/cn'

export function Checkbox({ id, checked, onChange, label, className, disabled }) {
  return (
    <label
      htmlFor={id}
      className={cn(
        'flex items-start gap-2.5 cursor-pointer select-none',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-red-600 focus:ring-red-500/30 dark:border-gray-600 dark:bg-gray-900"
      />
      {label && <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>}
    </label>
  )
}
