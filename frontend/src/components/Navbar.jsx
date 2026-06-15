import { useState } from 'react'
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  Menu,
  X,
  Bell,
  Moon,
  Sun,
  MapPin,
  LayoutDashboard,
  Hospital,
  Brain,
  AlertTriangle,
  Inbox,
  Droplets,
  Sparkles,
  LogOut,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useTheme } from '@/hooks/useTheme.jsx'
import { useRequests } from '@/hooks/useRequests'
import { useAuth } from '@/hooks/useAuth'
import { ProfileDropdown } from '@/components/ProfileDropdown'
import { cn } from '@/utils/cn'

const navLinks = [
  { to: '/', labelKey: 'home' },
  { to: '/requests', labelKey: 'requests', icon: Inbox, badge: true },
  { to: '/emergency', labelKey: 'emergency', icon: AlertTriangle },
  { to: '/map', labelKey: 'map', icon: MapPin },
  { to: '/dashboard', labelKey: 'dashboard', icon: LayoutDashboard },
  { to: '/ai-match', labelKey: 'aiMatch', icon: Brain },
  // { to: '/hospital', labelKey: 'hospital', icon: Hospital },
]

export function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const { dark, toggle } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()
  const { notifications, unreadCount, unreadNotifCount, openNotification } = useRequests()
  const { isAuthenticated, openAuth, openDonorRegistration, signOut } = useAuth()

  const handleNotificationClick = (notif) => {
    openNotification(notif.requestId)
    setNotifOpen(false)
    setOpen(false)
    navigate(`/requests?id=${notif.requestId}`)
  }

  const handleSignOut = async () => {
    setOpen(false)
    await signOut()
    navigate('/')
  }

  return (
    <motion.header
      id="navbar"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 glass border-b border-gray-200/50 dark:border-gray-800/50"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary shadow-lg shadow-red-500/30 group-hover:scale-105 transition-transform duration-300">
            <Heart className="h-5 w-5 text-white fill-white" />
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-lg tracking-tight">LifeLink</span>
            <span className="text-xs text-red-500 font-semibold block -mt-0.5">{t('network')}</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to
            const showBadge = link.badge && unreadCount > 0
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-[1.02]',
                  isActive
                    ? 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400'
                    : 'text-gray-600 hover:text-red-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-red-400'
                )}
              >
                <span className="flex items-center gap-1.5">
                  {link.icon && <link.icon className="h-3.5 w-3.5" />}
                  {t(link.labelKey)}
                </span>
                {showBadge && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-white dark:ring-gray-900"
                  >
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </motion.span>
                )}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          {isAuthenticated && (
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hover:scale-105"
              aria-label={t('notifications')}
            >
              <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              {unreadNotifCount > 0 && (
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-900"
                />
              )}
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute right-0 top-12 w-80 sm:w-96 glass rounded-2xl p-4 shadow-2xl border border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-semibold text-sm">{t('notifications')}</p>
                    {unreadNotifCount > 0 && (
                      <span className="text-xs font-bold text-red-600">{unreadNotifCount} {t('newNotifs')}</span>
                    )}
                  </div>
                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <button
                        key={notif.id}
                        type="button"
                        onClick={() => handleNotificationClick(notif)}
                        className={cn(
                          'w-full text-left rounded-xl p-3 text-sm transition-all duration-200 hover:scale-[1.01] hover:shadow-md',
                          notif.type === 'emergency'
                            ? 'bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-950/50'
                            : notif.type === 'organ'
                            ? 'bg-purple-50 dark:bg-purple-950/30 hover:bg-purple-100 dark:hover:bg-purple-950/50'
                            : 'bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800',
                          notif.unread && 'ring-1 ring-red-300/50 dark:ring-red-800/50'
                        )}
                      >
                        <div className="flex items-start gap-2">
                          {notif.type === 'organ' ? (
                            <Sparkles className="h-4 w-4 text-purple-500 shrink-0 mt-0.5" />
                          ) : (
                            <Droplets className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 min-w-0">
                            <span className="font-medium text-gray-900 dark:text-white block">{notif.title}</span>
                            <p className="text-gray-600 dark:text-gray-400 mt-0.5 truncate">{notif.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                          </div>
                          {notif.unread && (
                            <span className="h-2 w-2 rounded-full bg-red-500 shrink-0 mt-1.5" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                  <Link
                    to="/requests"
                    onClick={() => setNotifOpen(false)}
                    className="block mt-3 text-center text-xs font-semibold text-red-600 hover:text-red-700 dark:text-red-400 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                  >
                    {t('viewAllRequests')}
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          )}

          <button
            onClick={toggle}
            className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5 text-gray-600" />}
          </button>

          {isAuthenticated ? (
            <ProfileDropdown onOpenDonorRegistration={openDonorRegistration} />
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => openAuth('signin')}>
                Sign In
              </Button>
              <Button size="sm" onClick={() => openAuth('signup')}>
                Sign Up
              </Button>
            </div>
          )}

          <Link to="/emergency" className="hidden md:block">
            <Button variant="emergency" size="sm">
              <AlertTriangle className="h-4 w-4" />
              {t('sos')}
            </Button>
          </Link>

          <button
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-gray-200 dark:border-gray-800 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors',
                    location.pathname === link.to
                      ? 'bg-red-50 text-red-600 dark:bg-red-950/50'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  )}
                >
                  {link.icon && <link.icon className="h-4 w-4" />}
                  {t(link.labelKey)}
                  {link.badge && unreadCount > 0 && (
                    <span className="ml-auto min-w-[22px] h-[22px] flex items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white px-1.5">
                      {unreadCount}
                    </span>
                  )}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
                    <LayoutDashboard className="h-4 w-4" />
                    {t('dashboard')}
                  </Link>
                  <Link to="/profile" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
                    <User className="h-4 w-4" />
                    {t('profile')}
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-2 sm:hidden">
                  <Button variant="outline" onClick={() => { setOpen(false); openAuth('signin') }}>
                    Sign In
                  </Button>
                  <Button onClick={() => { setOpen(false); openAuth('signup') }}>
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
