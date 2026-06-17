import { Phone } from 'lucide-react'
import { cn } from '@/utils/cn'
import {
  formatIndianPhone,
  INDIAN_PHONE_PLACEHOLDER,
  isValidIndianPhone,
} from '@/utils/phoneIN'

export function PhoneInput({
  value,
  onChange,
  className,
  variant = 'default',
  showIcon = true,
  required,
  id,
  disabled,
  'aria-invalid': ariaInvalid,
}) {
  const isOrgan = variant === 'organ'
  const formatted = formatIndianPhone(value ?? '')
  const valid = !value || isValidIndianPhone(value)

  const handleChange = (e) => {
    onChange(formatIndianPhone(e.target.value))
  }

  return (
    <div className="relative">
      {showIcon && (
        <Phone
          className={cn(
            'absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4',
            isOrgan ? 'text-purple-500' : 'text-gray-400'
          )}
        />
      )}
      <input
        id={id}
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        required={required}
        disabled={disabled}
        aria-invalid={ariaInvalid ?? (!valid && formatted.length > 4)}
        value={formatted}
        onChange={handleChange}
        placeholder={INDIAN_PHONE_PLACEHOLDER}
        maxLength={15}
        className={cn(
          'flex h-11 w-full rounded-xl border bg-white px-4 py-2 text-sm transition-all duration-200',
          'placeholder:text-gray-400 dark:bg-gray-900 dark:placeholder:text-gray-500',
          showIcon && 'pl-10',
          isOrgan
            ? 'border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 dark:border-purple-800'
            : 'border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 dark:border-gray-700',
          !valid && formatted.length > 6 && 'border-orange-400 focus:border-orange-500 focus:ring-orange-500/20',
          className
        )}
      />
      {!valid && formatted.length > 6 && (
        <p className="mt-1 text-xs text-orange-600 dark:text-orange-400">
          Enter a valid 10-digit Indian mobile number
        </p>
      )}
    </div>
  )
}
