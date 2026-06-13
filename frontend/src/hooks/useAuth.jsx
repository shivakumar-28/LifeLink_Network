import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { userProfile as defaultProfile } from '@/data/mockData'

const AUTH_STORAGE_KEY = 'lifelink_auth'
const ACCOUNTS_STORAGE_KEY = 'lifelink_accounts'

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

function loadAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveAccount(email, account) {
  const accounts = loadAccounts()
  accounts[email.trim().toLowerCase()] = account
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts))
}

function buildDemoUser(overrides = {}) {
  const name = overrides.name || defaultProfile.name
  return {
    ...defaultProfile,
    ...overrides,
    name,
    initials: getInitials(name),
    email: overrides.email || defaultProfile.email,
    donorProfile: { ...DEFAULT_DONOR_PROFILE, ...overrides.donorProfile },
  }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = loadStoredAuth()
    return stored?.user ?? null
  })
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

  const signIn = useCallback(({ email, password }) => {
    if (!email?.trim() || !password?.trim()) {
      return { success: false, error: 'Email and password are required.' }
    }
    const normalizedEmail = email.trim().toLowerCase()
    const accounts = loadAccounts()
    const account = accounts[normalizedEmail]
    if (!account) {
      return { success: false, error: 'No account found. Please sign up first.' }
    }
    if (account.password !== password) {
      return { success: false, error: 'Invalid email or password.' }
    }
    const stored = loadStoredAuth()
    const sessionUser = stored?.user
    const nextUser =
      sessionUser?.email?.toLowerCase() === normalizedEmail
        ? { ...account.profile, ...sessionUser, email: account.profile.email }
        : account.profile
    setUser(nextUser)
    persist(nextUser)
    return { success: true, user: nextUser }
  }, [persist])

  const signUp = useCallback(({ name, email, password }) => {
    if (!name?.trim() || !email?.trim() || !password?.trim()) {
      return { success: false, error: 'All fields are required.' }
    }
    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' }
    }
    const normalizedEmail = email.trim().toLowerCase()
    const accounts = loadAccounts()
    if (accounts[normalizedEmail]) {
      return { success: false, error: 'An account with this email already exists. Please sign in.' }
    }
    const profile = buildDemoUser({
      name: name.trim(),
      email: email.trim(),
      memberSince: new Date().toISOString().slice(0, 7),
      donationScore: 0,
      livesSaved: 0,
      heroRank: 999,
      totalDonations: 0,
      donorProfile: { ...DEFAULT_DONOR_PROFILE },
    })
    saveAccount(normalizedEmail, {
      password,
      profile,
    })
    return { success: true, email: profile.email }
  }, [])

  const signOut = useCallback(() => {
    setUser(null)
    persist(null)
  }, [persist])

  const syncAccountProfile = useCallback((nextUser) => {
    const email = nextUser?.email?.trim().toLowerCase()
    if (!email) return
    const accounts = loadAccounts()
    const account = accounts[email]
    if (account) {
      saveAccount(email, { ...account, profile: nextUser })
    }
  }, [])

  const updateDonorProfile = useCallback((patch) => {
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
      syncAccountProfile(nextUser)
      return nextUser
    })
  }, [persist, syncAccountProfile])

  const completeDonorRegistration = useCallback((registration) => {
    updateDonorProfile({
      ...registration,
      registered: true,
    })
  }, [updateDonorProfile])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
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
