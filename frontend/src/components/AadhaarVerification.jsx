import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cn } from '@/utils/cn'
import { formatAadhaar, mockVerifyAadhaar } from '@/utils/aadhaarMock'

const ERROR_MESSAGES = {
  invalidAadhaar: 'Enter a valid 12-digit Aadhaar number.',
  dobRequired: 'Date of birth is required for age verification.',
  invalidDob: 'Enter a valid date of birth.',
  underage: 'You must be 18 or older to register as a donor.',
}

export function AadhaarVerification({ onVerified, disabled = false }) {
  const [aadhaar, setAadhaar] = useState('')
  const [dob, setDob] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const handleVerify = async () => {
    setError('')
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 900))

    const verification = mockVerifyAadhaar(aadhaar, dob)
    if (!verification.success) {
      setStatus('error')
      setError(ERROR_MESSAGES[verification.error] || 'Verification failed.')
      setResult(null)
      return
    }

    setStatus('verified')
    setResult(verification)
    onVerified?.({
      aadhaarVerified: true,
      maskedAadhaar: verification.maskedAadhaar,
      dateOfBirth: dob,
      verifiedAge: verification.age,
    })
  }

  return (
    <div className={cn('rounded-2xl border p-5', disabled && 'opacity-60 pointer-events-none')}>
      <div className="flex items-start gap-3 mb-4">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <div>
          <h4 className="font-bold text-sm">Aadhaar Age Verification</h4>
          <p className="text-xs text-gray-500 mt-1">
            Required for donor registration. Must be 18+ (mock verification for demo).
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold mb-1.5 block">Aadhaar Number</label>
          <Input
            value={aadhaar}
            onChange={(e) => setAadhaar(formatAadhaar(e.target.value))}
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            disabled={status === 'verified'}
          />
        </div>
        <div>
          <label className="text-xs font-semibold mb-1.5 block">Date of Birth</label>
          <Input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            disabled={status === 'verified'}
          />
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 p-3 text-sm text-red-700 dark:text-red-300"
          >
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}

        {status === 'verified' && result && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-900 p-3 text-sm text-green-700 dark:text-green-300"
          >
            <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Verified · Age {result.age} · {result.maskedAadhaar}
            </span>
          </motion.div>
        )}

        {status !== 'verified' && (
          <Button type="button" className="w-full" onClick={handleVerify} disabled={status === 'loading'}>
            {status === 'loading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <Shield className="h-4 w-4" />
                Verify with Aadhaar
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}
