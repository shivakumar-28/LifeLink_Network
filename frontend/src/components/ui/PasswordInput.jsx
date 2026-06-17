import { useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Input } from '@/components/ui/Input'

export function PasswordInput({ className, showIcon = true, ...props }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      {showIcon && (
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      )}
      <Input
        type={visible ? 'text' : 'password'}
        className={cn(showIcon && 'pl-10', 'pr-10', className)}
        {...props}
      />
      <button
        type="button"
        tabIndex={-1}
        onClick={() => setVisible((v) => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        aria-label={visible ? 'Hide password' : 'Show password'}
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  )
}
