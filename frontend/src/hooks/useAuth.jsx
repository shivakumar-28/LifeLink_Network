import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { userProfile as defaultProfile } from '@/data/mockData'
import {
  AUTH_STORAGE_KEY,
  clearTokens,
  fetchCurrentUser,
  getAccessToken,
  getRefreshToken,
  loginUser,
  logoutUser,
  registerUser,
  setAuthFailureHandler,
  setTokens,
} from '@/api/authApi'

const DEFAULT_DONOR_PROFILE = {
  registered: false,
  donorTypes: [],
  bloodGroup: '',
  availability: '',
  location: '',
  emergencyContact: '',
  organs: [],
  aadhaarVerified: false,
  maskedAadhaar: '',
  dateOfBirth: '',
  verifiedAge: null,
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function loadStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function buildAppUser(apiUser, existingUser = null) {
  const name = apiUser?.name || existingUser?.name || defaultProfile.name
  const email = apiUser?.email || existingUser?.email || defaultProfile.email

  return {
    ...defaultProfile,
    ...existingUser,
    id: apiUser?.id ?? existingUser?.id,
    name,
    initials: getInitials(name),
    email,
    memberSince: apiUser?.member_since || existingUser?.memberSince || new Date().toISOString().slice(0, 7),
    donationScore: existingUser?.donationScore ?? 0,
    livesSaved: existingUser?.livesSaved ?? 0,
    heroRank: existingUser?.heroRank ?? 999,
    totalDonations: existingUser?.totalDonations ?? 0,
    organDonor: existingUser?.organDonor ?? false,
    emergencyReady: existingUser?.emergencyReady ?? false,
    donorProfile: { ...DEFAULT_DONOR_PROFILE, ...existingUser?.donorProfile },
  }
}

function validateEmail(email) {
  if (!email?.trim()) return 'Email is required.'
  if (!EMAIL_REGEX.test(email.trim())) return 'Please enter a valid email address.'
  return null
}

function validatePassword(password) {
  if (!password?.trim()) return 'Password is required.'
  if (password.length < 6) return 'Password must be at least 6 characters.'
  return null
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = loadStoredAuth()
    return stored?.user ?? null
  })
  const [isInitializing, setIsInitializing] = useState(true)
  const [authModal, setAuthModal] = useState({
    open: false,
    mode: 'signin',
    redirect: null,
    intent: null,
    message: null,
  })
  const [donorModalOpen, setDonorModalOpen] = useState(false)

  const persist = useCallback((nextUser) => {
    if (nextUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user: nextUser }))
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [])

  const clearSession = useCallback(() => {
    setUser(null)
    persist(null)
    clearTokens()
  }, [persist])

  const establishSession = useCallback(
    (apiUser, tokens) => {
      setTokens(tokens)
      const stored = loadStoredAuth()
      const existingUser =
        stored?.user?.email?.toLowerCase() === apiUser.email?.toLowerCase() ? stored.user : null
      const nextUser = buildAppUser(apiUser, existingUser)
      setUser(nextUser)
      persist(nextUser)
      return nextUser
    },
    [persist]
  )

  const openAuth = useCallback((mode = 'signin', options = {}) => {
    setAuthModal((prev) => ({
      open: true,
      mode,
      redirect: 'redirect' in options ? options.redirect : null,
      intent: 'intent' in options ? options.intent : null,
      message: 'message' in options ? options.message : null,
    }))
  }, [])

  const closeAuth = useCallback(() => {
    setAuthModal({ open: false, mode: 'signin', redirect: null, intent: null, message: null })
  }, [])

  const openDonorRegistration = useCallback(() => {
    setDonorModalOpen(true)
  }, [])

  const closeDonorRegistration = useCallback(() => {
    setDonorModalOpen(false)
  }, [])

  const signIn = useCallback(
    async ({ email, password }) => {
      const emailError = validateEmail(email)
      if (emailError) return { success: false, error: emailError }

      const passwordError = validatePassword(password)
      if (passwordError) return { success: false, error: passwordError }

      const result = await loginUser({ email: email.trim(), password })
      if (!result.success) {
        if (result.status === 401) {
          return { success: false, error: 'Invalid email or password.' }
        }
        return { success: false, error: result.error }
      }

      const nextUser = establishSession(result.user, result.tokens)
      return { success: true, user: nextUser }
    },
    [establishSession]
  )

  const signUp = useCallback(async ({ name, email, password }) => {
    if (!name?.trim()) {
      return { success: false, error: 'Full name is required.' }
    }

    const emailError = validateEmail(email)
    if (emailError) return { success: false, error: emailError }

    const passwordError = validatePassword(password)
    if (passwordError) return { success: false, error: passwordError }

    const result = await registerUser({
      name: name.trim(),
      email: email.trim(),
      password,
    })

    if (!result.success) {
      if (result.error?.toLowerCase().includes('already exists')) {
        return { success: false, error: 'An account with this email already exists. Please sign in.' }
      }
      return { success: false, error: result.error }
    }

    return { success: true, email: result.user.email, message: result.message }
  }, [])

  const signOut = useCallback(async () => {
    await logoutUser()
    clearSession()
  }, [clearSession])

  const updateDonorProfile = useCallback(
    (patch) => {
      setUser((prev) => {
        if (!prev) return prev
        const nextUser = {
          ...prev,
          donorProfile: { ...prev.donorProfile, ...patch },
          organDonor: patch.donorTypes?.includes('organ') || patch.organs?.length > 0 || prev.organDonor,
          emergencyReady: patch.donorTypes?.includes('blood') || prev.emergencyReady,
        }
        if (patch.bloodGroup) nextUser.bloodType = patch.bloodGroup
        if (patch.location) nextUser.location = patch.location
        if (patch.emergencyContact) nextUser.phone = patch.emergencyContact
        persist(nextUser)
        return nextUser
      })
    },
    [persist]
  )

  const completeDonorRegistration = useCallback(
    (registration) => {
      updateDonorProfile({
        ...registration,
        registered: true,
      })
    },
    [updateDonorProfile]
  )

  useEffect(() => {
    setAuthFailureHandler(() => {
      clearSession()
    })
  }, [clearSession])

  useEffect(() => {
    let cancelled = false

    async function restoreSession() {
      const accessToken = getAccessToken()
      const refreshToken = getRefreshToken()
      const stored = loadStoredAuth()

      if (!accessToken && !refreshToken) {
        if (!cancelled) setIsInitializing(false)
        return
      }

      const result = await fetchCurrentUser()
      if (cancelled) return

      if (result.success) {
        const nextUser = buildAppUser(result.user, stored?.user)
        setUser(nextUser)
        persist(nextUser)
      } else {
        clearSession()
      }

      setIsInitializing(false)
    }

    restoreSession()

    return () => {
      cancelled = true
    }
  }, [clearSession, persist])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user) && Boolean(getAccessToken() || getRefreshToken()),
      isInitializing,
      authModal,
      donorModalOpen,
      openAuth,
      closeAuth,
      openDonorRegistration,
      closeDonorRegistration,
      signIn,
      signUp,
      signOut,
      updateDonorProfile,
      completeDonorRegistration,
    }),
    [
      user,
      isInitializing,
      authModal,
      donorModalOpen,
      openAuth,
      closeAuth,
      openDonorRegistration,
      closeDonorRegistration,
      signIn,
      signUp,
      signOut,
      updateDonorProfile,
      completeDonorRegistration,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
