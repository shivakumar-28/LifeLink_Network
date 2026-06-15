import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Mail, Lock, User } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/utils/cn'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateSignInForm({ email, password }) {
  const errors = {}
  if (!email?.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!password?.trim()) {
    errors.password = 'Password is required.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }
  return errors
}

function validateSignUpForm({ name, email, password }) {
  const errors = validateSignInForm({ email, password })
  if (!name?.trim()) {
    errors.name = 'Full name is required.'
  }
  return errors
}

export function AuthModal() {
  const navigate = useNavigate()
  const { authModal, closeAuth, openAuth, signIn, signUp } = useAuth()
  const { open, mode, redirect, intent, message } = authModal

  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [signInForm, setSignInForm] = useState({ email: '', password: '' })
  const [signUpForm, setSignUpForm] = useState({ name: '', email: '', password: '' })

  useEffect(() => {
    if (!open) {
      setFormError('')
      setFieldErrors({})
      setLoading(false)
    }
  }, [open])

  const handleSignInSuccess = () => {
    closeAuth()
    const destination = redirect || '/dashboard'
    navigate(
      destination,
      intent === 'donor' ? { state: { openDonorRegistration: true } } : undefined
    )
  }

  const handleSignIn = async (e) => {
    e.preventDefault()
    setLoading(true)
    setFormError('')
    const errors = validateSignInForm(signInForm)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      setLoading(false)
      return
    }

    const result = await signIn(signInForm)
    setLoading(false)
    if (!result.success) {
      setFormError(result.error)
      return
    }
    handleSignInSuccess()
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    setLoading(true)
    setFormError('')
    const errors = validateSignUpForm(signUpForm)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      setLoading(false)
      return
    }

    const result = await signUp(signUpForm)
    setLoading(false)
    if (!result.success) {
      setFormError(result.error)
      return
    }
    setSignInForm({ email: signUpForm.email.trim(), password: '' })
    setSignUpForm({ name: '', email: '', password: '' })
    openAuth('signin', {
      redirect,
      intent,
      message: result.message || 'Account created successfully. Please sign in.',
    })
  }

  const renderFieldError = (field) =>
    fieldErrors[field] ? (
      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{fieldErrors[field]}</p>
    ) : null

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={closeAuth}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md glass rounded-3xl shadow-2xl border border-gray-200/60 dark:border-gray-700/60 overflow-hidden"
        >
          <div className="h-1 gradient-primary" />
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-red-500/25">
                  <Heart className="h-5 w-5 text-white fill-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">
                    {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {intent === 'donor' ? 'Sign in to register as a life-saving donor' : 'LifeLink Network'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAuth}
                className="h-9 w-9 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex gap-2 p-1 rounded-xl bg-gray-100 dark:bg-gray-800 mb-6">
              {['signin', 'signup'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFormError('')
                    setFieldErrors({})
                    openAuth(tab, { redirect, intent })
                  }}
                  className={cn(
                    'flex-1 py-2 rounded-lg text-sm font-semibold transition-all',
                    mode === tab
                      ? 'bg-white dark:bg-gray-900 shadow text-red-600 dark:text-red-400'
                      : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  {tab === 'signin' ? 'Sign In' : 'Sign Up'}
                </button>
              ))}
            </div>

            {message && (
              <p className="mb-4 text-sm text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl px-3 py-2">
                {message}
              </p>
            )}

            {formError && (
              <p className="mb-4 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 rounded-xl px-3 py-2">
                {formError}
              </p>
            )}

            {mode === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold mb-1.5 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="email"
                      className="pl-10"
                      placeholder="you@email.com"
                      value={signInForm.email}
                      onChange={(e) => setSignInForm((f) => ({ ...f, email: e.target.value }))}
                      disabled={loading}
                      required
                    />
                  </div>
                  {renderFieldError('email')}
                </div>
                <div>
                  <label className="text-xs font-semibold mb-1.5 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="password"
                      className="pl-10"
                      placeholder="••••••••"
                      value={signInForm.password}
                      onChange={(e) => setSignInForm((f) => ({ ...f, password: e.target.value }))}
                      disabled={loading}
                      required
                    />
                  </div>
                  {renderFieldError('password')}
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold mb-1.5 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      className="pl-10"
                      placeholder="Your name"
                      value={signUpForm.name}
                      onChange={(e) => setSignUpForm((f) => ({ ...f, name: e.target.value }))}
                      disabled={loading}
                      required
                    />
                  </div>
                  {renderFieldError('name')}
                </div>
                <div>
                  <label className="text-xs font-semibold mb-1.5 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="email"
                      className="pl-10"
                      placeholder="you@email.com"
                      value={signUpForm.email}
                      onChange={(e) => setSignUpForm((f) => ({ ...f, email: e.target.value }))}
                      disabled={loading}
                      required
                    />
                  </div>
                  {renderFieldError('email')}
                </div>
                <div>
                  <label className="text-xs font-semibold mb-1.5 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="password"
                      className="pl-10"
                      placeholder="Min. 6 characters"
                      value={signUpForm.password}
                      onChange={(e) => setSignUpForm((f) => ({ ...f, password: e.target.value }))}
                      disabled={loading}
                      required
                    />
                  </div>
                  {renderFieldError('password')}
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Creating account...' : 'Sign Up'}
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
