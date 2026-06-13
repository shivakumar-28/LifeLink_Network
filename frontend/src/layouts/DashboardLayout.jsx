import { Outlet, Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  MapPin,
  User,
  Brain,
  AlertTriangle,
  Heart,
} from 'lucide-react'
import { cn } from '@/utils/cn'

const sidebarLinks = [
  { to: '/dashboard', labelKey: 'sidebarOverview', icon: LayoutDashboard },
  { to: '/map', labelKey: 'sidebarNearbyMap', icon: MapPin },
  { to: '/ai-match', labelKey: 'sidebarAiMatches', icon: Brain },
  { to: '/emergency', labelKey: 'emergency', icon: AlertTriangle },
  { to: '/profile', labelKey: 'profile', icon: User },
]

export function DashboardLayout() {
  const { t } = useTranslation()
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="flex">
        <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 pt-20">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-8 px-2">
              <div className="h-9 w-9 rounded-lg gradient-primary flex items-center justify-center">
                <Heart className="h-4 w-4 text-white fill-white" />
              </div>
              <span className="font-bold">LifeLink</span>
            </div>
            <nav className="space-y-1">
              {sidebarLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                    location.pathname === link.to
                      ? 'gradient-primary text-white shadow-lg shadow-red-500/20'
                      : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {t(link.labelKey)}
                </Link>
              ))}
            </nav>
          </div>
        </aside>
        <div className="flex-1 lg:pl-64">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
