import { cn } from '@/utils/cn'

export function getPasswordCriteria(password = '') {
  return {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  }
}

export function getPasswordStrength(password = '') {
  const criteria = getPasswordCriteria(password)
  const met = Object.values(criteria).filter(Boolean).length

  if (!password) return null
  if (met <= 2 || !criteria.length) return 'weak'
  if (met <= 4) return 'medium'
  return 'strong'
}

const STRENGTH_CONFIG = {
  weak: { label: 'Weak', color: 'bg-red-500', width: '33%' },
  medium: { label: 'Medium', color: 'bg-amber-500', width: '66%' },
  strong: { label: 'Strong', color: 'bg-emerald-500', width: '100%' },
}

export function PasswordStrength({ password }) {
  const strength = getPasswordStrength(password)

  if (!password) return null

  const config = STRENGTH_CONFIG[strength]

  return (
    <div className="mt-2 space-y-1.5">
      <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-300', config.color)}
          style={{ width: config.width }}
        />
      </div>
      <p
        className={cn(
          'text-xs font-medium',
          strength === 'weak' && 'text-red-600 dark:text-red-400',
          strength === 'medium' && 'text-amber-600 dark:text-amber-400',
          strength === 'strong' && 'text-emerald-600 dark:text-emerald-400'
        )}
      >
        {config.label}
      </p>
    </div>
  )
}
