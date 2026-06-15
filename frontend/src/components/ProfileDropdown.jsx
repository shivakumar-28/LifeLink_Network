import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  LayoutDashboard,
  Droplets,
  LogOut,
  ChevronDown,
  Trophy,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useTranslation } from 'react-i18next'
import { cn } from '@/utils/cn'

export function ProfileDropdown({ onOpenDonorRegistration }) {
  const { t } = useTranslation()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (!user) return null

  const donorRegistered = user.donorProfile?.registered

  const handleSignOut = async () => {
    setOpen(false)
    setSigningOut(true)
    try {
      await signOut()
      navigate('/')
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <div ref={rootRef} className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 pl-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 py-1 pr-1 transition-colors"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm ring-2 ring-red-200 dark:ring-red-900 hover:scale-105 transition-transform duration-300">
          {user.initials}
        </div>
        <ChevronDown
          className={cn('h-4 w-4 text-gray-500 transition-transform', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-12 w-64 glass rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden z-[60]"
          >
            <div className="p-4 border-b border-gray-200/50 dark:border-gray-700/50">
              <p className="font-semibold truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
              <div className="mt-2 flex items-center gap-2 text-xs">
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span className="text-gray-600 dark:text-gray-400">
                  {t('donationScore')}: <strong>{user.donationScore}</strong>
                </span>
              </div>
            </div>

            <div className="p-2">
              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <LayoutDashboard className="h-4 w-4 text-red-500" />
                {t('dashboard')}
              </Link>
              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <User className="h-4 w-4 text-red-500" />
                {t('profile')}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onOpenDonorRegistration?.()
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-purple-50 dark:hover:bg-purple-950/30 text-purple-700 dark:text-purple-300 transition-colors"
              >
                <Droplets className="h-4 w-4" />
                {donorRegistered ? 'Update Donor Profile' : 'Register as Donor'}
              </button>
            </div>

            <div className="p-2 border-t border-gray-200/50 dark:border-gray-700/50">
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" />
                {signingOut ? 'Signing out...' : 'Sign Out'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
