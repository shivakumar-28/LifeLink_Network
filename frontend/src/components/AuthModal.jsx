import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Eye, EyeOff, Loader2 } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/hooks/useAuth'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME_REGEX = /^[a-zA-Z0-9_]+$/

function GoogleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

function PasswordField({ value, onChange, placeholder, disabled, error }) {
  const [visible, setVisible] = useState(false)

  return (
    <div>
      <div className="relative">
        <Input
          type={visible ? 'text' : 'password'}
          className="pr-11"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-500 font-medium">{error}</p>}
    </div>
  )
}

function FieldLabel({ children, required }) {
  return (
    <label className="text-xs font-semibold text-gray-700 mb-2.5 block">
      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  )
}

function FieldError({ message }) {
  if (!message) return null
  return <p className="mt-2 text-xs text-red-500 font-medium">{message}</p>
}

function isPasswordStrong(password) {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  )
}

function validateSignUpForm(form) {
  const errors = {}

  if (!form.username?.trim()) {
    errors.username = 'Username is required.'
  } else if (/\s/.test(form.username)) {
    errors.username = 'Username cannot contain spaces.'
  } else if (!USERNAME_REGEX.test(form.username)) {
    errors.username = 'Only letters, numbers and underscore allowed.'
  }

  if (!form.firstName?.trim()) errors.firstName = 'First name is required.'
  if (!form.lastName?.trim()) errors.lastName = 'Last name is required.'

  const mobileDigits = form.mobile.replace(/\D/g, '')
  if (!mobileDigits) {
    errors.mobile = 'Mobile number is required.'
  } else if (mobileDigits.length !== 10) {
    errors.mobile = 'Invalid mobile. Enter a valid 10-digit number.'
  }

  if (!form.email?.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!form.password?.trim()) {
    errors.password = 'Password is required.'
  } else if (!isPasswordStrong(form.password)) {
    errors.password = 'Password is too weak. Follow the requirements below.'
  }

  if (!form.confirmPassword?.trim()) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

function validateSignInForm(form) {
  const errors = {}
  const identifier = form.identifier?.trim()

  if (!identifier) {
    errors.identifier = 'Username or email is required.'
  } else if (identifier.includes('@') && !EMAIL_REGEX.test(identifier)) {
    errors.identifier = 'Please enter a valid email address.'
  } else if (!identifier.includes('@') && !USERNAME_REGEX.test(identifier)) {
    errors.identifier = 'Invalid username format.'
  }

  const mobileDigits = form.mobile.replace(/\D/g, '')
  if (form.mobile.trim() && mobileDigits.length !== 10) {
    errors.mobile = 'Invalid mobile. Enter a valid 10-digit number.'
  }

  if (!form.password?.trim()) {
    errors.password = 'Password is required.'
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

function OrDivider() {
  return (
    <div className="flex items-center gap-3 my-5">
      <div className="flex-1 h-px bg-gray-200" />
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">or</span>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  )
}

export function AuthModal() {
  const navigate = useNavigate()
  const { authModal, closeAuth, openAuth, signIn, signUp } = useAuth()
  const { open, mode, redirect, intent, message } = authModal

  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const [signInForm, setSignInForm] = useState({
    identifier: '',
    mobile: '',
    password: '',
  })

  const [signUpForm, setSignUpForm] = useState({
    username: '',
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  useEffect(() => {
    if (!open) {
      setFormError('')
      setFieldErrors({})
      setLoading(false)
    }
  }, [open])

  const switchTab = (tab) => {
    setFormError('')
    setFieldErrors({})
    openAuth(tab, { redirect, intent })
  }

  const handleGoogleClick = () => {
    console.log('Coming soon')
  }

  const handleForgotPassword = () => {
    console.log('Forgot Password coming soon')
  }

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

    const result = await signIn({
      email: signInForm.identifier.trim(),
      password: signInForm.password,
    })

    setLoading(false)
    if (!result.success) {
      const err = result.error || ''
      if (err.toLowerCase().includes('invalid') || err.toLowerCase().includes('password')) {
        setFormError(err)
      } else {
        setFormError(err)
      }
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

    const fullName = `${signUpForm.firstName.trim()} ${signUpForm.lastName.trim()}`.trim()

    const result = await signUp({
      name: fullName,
      email: signUpForm.email.trim(),
      password: signUpForm.password,
    })

    setLoading(false)
    if (!result.success) {
      const err = result.error || ''
      if (err.toLowerCase().includes('already exists') || err.toLowerCase().includes('email')) {
        if (err.toLowerCase().includes('username')) {
          setFieldErrors((prev) => ({ ...prev, username: 'Username already exists.' }))
        } else {
          setFieldErrors((prev) => ({ ...prev, email: 'An account with this email already exists.' }))
        }
      }
      setFormError(err)
      return
    }

    setSignInForm({
      identifier: signUpForm.email.trim(),
      mobile: '',
      password: '',
    })
    setSignUpForm({
      username: '',
      firstName: '',
      lastName: '',
      mobile: '',
      email: '',
      password: '',
      confirmPassword: '',
    })
    openAuth('signin', {
      redirect,
      intent,
      message: result.message || 'Account created successfully. Please sign in.',
    })
  }

  const updateSignUp = (key, value) => {
    setSignUpForm((f) => ({ ...f, [key]: value }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const updateSignIn = (key, value) => {
    setSignInForm((f) => ({ ...f, [key]: value }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const formatMobileInput = (value) => value.replace(/\D/g, '').slice(0, 10)

  return (
    <Modal open={open} onClose={closeAuth} className="!p-0">
      <div className="px-8 py-8">
        {/* Header - Center Aligned */}
        <div className="flex items-center justify-center mb-6">
          <div className="flex flex-col items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-red-500 flex items-center justify-center shadow-lg shadow-red-500/30">
              <Heart className="h-6 w-6 text-white fill-white" />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
                {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className="text-sm text-gray-500 mt-1">Join LifeLink Network</p>
            </div>
          </div>
        </div>

        {/* Google Button */}
        <Button
          type="button"
          variant="google"
          size="lg"
          className="w-full text-sm font-medium mb-1"
          onClick={handleGoogleClick}
        >
          <GoogleIcon className="h-5 w-5" />
          Continue with Google
        </Button>

        <OrDivider />

        {/* Messages */}
        {message && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-sm text-emerald-700 bg-emerald-50/80 rounded-xl px-4 py-3 border border-emerald-200/50 font-medium"
          >
            {message}
          </motion.p>
        )}

        {formError && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-sm text-red-600 bg-red-50/80 rounded-xl px-4 py-3 border border-red-200/50 font-medium"
          >
            {formError}
          </motion.p>
        )}

        {/* Forms with animation */}
        <AnimatePresence mode="wait">
          {mode === 'signin' ? (
            <motion.form
              key="signin"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              onSubmit={handleSignIn}
              className="space-y-4"
            >
              {/* Username or Email */}
              <div>
                <FieldLabel required>Username or Email</FieldLabel>
                <Input
                  placeholder="username or email"
                  value={signInForm.identifier}
                  onChange={(e) => updateSignIn('identifier', e.target.value)}
                  disabled={loading}
                  autoComplete="username"
                />
                <FieldError message={fieldErrors.identifier} />
              </div>

              {/* Mobile Number */}
              <div>
                <FieldLabel>Mobile Number</FieldLabel>
                <div className="flex gap-2">
                  <div className="flex h-12 shrink-0 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm font-semibold text-gray-600">
                    +91
                  </div>
                  <Input
                    type="tel"
                    inputMode="numeric"
                    className="flex-1"
                    placeholder="9876543210"
                    value={signInForm.mobile}
                    onChange={(e) => updateSignIn('mobile', formatMobileInput(e.target.value))}
                    disabled={loading}
                    maxLength={10}
                  />
                </div>
                <FieldError message={fieldErrors.mobile} />
              </div>

              {/* Password */}
              <div>
                <FieldLabel required>Password</FieldLabel>
                <PasswordField
                  placeholder="Enter your password"
                  value={signInForm.password}
                  onChange={(e) => updateSignIn('password', e.target.value)}
                  disabled={loading}
                  error={fieldErrors.password}
                />
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs font-semibold text-red-500 hover:text-red-600 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Sign In Button */}
              <Button
                type="submit"
                variant="auth"
                size="lg"
                className="w-full mt-6"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>

              {/* Sign Up Link */}
              <p className="text-center text-sm text-gray-600 pt-3">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchTab('signup')}
                  className="font-semibold text-red-500 hover:text-red-600 transition-colors"
                >
                  Sign Up
                </button>
              </p>
            </motion.form>
          ) : (
            <motion.form
              key="signup"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              onSubmit={handleSignUp}
              className="space-y-4"
            >
              {/* Username */}
              <div>
                <FieldLabel required>Username</FieldLabel>
                <Input
                  placeholder=""
                  value={signUpForm.username}
                  onChange={(e) =>
                    updateSignUp('username', e.target.value.replace(/\s/g, ''))
                  }
                  disabled={loading}
                  autoComplete="username"
                />
                <p className="mt-2 text-xs text-gray-500">Only letters, numbers and underscore</p>
                <FieldError message={fieldErrors.username} />
              </div>

              {/* First Name and Last Name */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel required>First Name</FieldLabel>
                  <Input
                    placeholder=""
                    value={signUpForm.firstName}
                    onChange={(e) => updateSignUp('firstName', e.target.value)}
                    disabled={loading}
                    autoComplete="given-name"
                  />
                  <FieldError message={fieldErrors.firstName} />
                </div>
                <div>
                  <FieldLabel required>Last Name</FieldLabel>
                  <Input
                    placeholder=""
                    value={signUpForm.lastName}
                    onChange={(e) => updateSignUp('lastName', e.target.value)}
                    disabled={loading}
                    autoComplete="family-name"
                  />
                  <FieldError message={fieldErrors.lastName} />
                </div>
              </div>

              {/* Email */}
              <div>
                <FieldLabel required>Email</FieldLabel>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={signUpForm.email}
                  onChange={(e) => updateSignUp('email', e.target.value)}
                  disabled={loading}
                  autoComplete="email"
                />
                <FieldError message={fieldErrors.email} />
              </div>

              {/* Mobile Number */}
              <div>
                <FieldLabel required>Mobile Number</FieldLabel>
                <div className="flex gap-2">
                  <div className="flex h-12 shrink-0 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm font-semibold text-gray-600">
                    +91
                  </div>
                  <Input
                    type="tel"
                    inputMode="numeric"
                    className="flex-1"
                    placeholder=""
                    value={signUpForm.mobile}
                    onChange={(e) => updateSignUp('mobile', formatMobileInput(e.target.value))}
                    disabled={loading}
                    maxLength={10}
                  />
                </div>
                <FieldError message={fieldErrors.mobile} />
              </div>

              {/* Password and Confirm Password */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel required>Password</FieldLabel>
                  <PasswordField
                    placeholder="Create password"
                    value={signUpForm.password}
                    onChange={(e) => updateSignUp('password', e.target.value)}
                    disabled={loading}
                    error={fieldErrors.password}
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Min 8 chars, 1 uppercase &amp; 1 special
                  </p>
                </div>
                <div>
                  <FieldLabel required>Confirm</FieldLabel>
                  <PasswordField
                    placeholder="Re-enter password"
                    value={signUpForm.confirmPassword}
                    onChange={(e) => updateSignUp('confirmPassword', e.target.value)}
                    disabled={loading}
                    error={fieldErrors.confirmPassword}
                  />
                </div>
              </div>

              {/* Create Account Button */}
              <Button
                type="submit"
                variant="auth"
                size="lg"
                className="w-full mt-6"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>

              {/* Sign In Link */}
              <p className="text-center text-sm text-gray-600 pt-3">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchTab('signin')}
                  className="font-semibold text-red-500 hover:text-red-600 transition-colors"
                >
                  Sign In
                </button>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  )
}
