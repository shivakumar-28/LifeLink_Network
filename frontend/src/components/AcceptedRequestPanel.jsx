import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Navigation, MapPin, Phone, Clock, CheckCircle, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export function AcceptedRequestPanel({ request, onNavigate, onContact }) {
  const { t } = useTranslation()

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="mt-4 space-y-4 overflow-hidden"
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="flex items-center gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-900"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 0.6 }}
        >
          <CheckCircle className="h-8 w-8 text-green-600" />
        </motion.div>
        <div>
          <p className="font-bold text-green-700 dark:text-green-400">{t('requestAccepted')}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('assignedDonor')}</p>
        </div>
        <Badge variant="success" className="ml-auto shrink-0">
          <Shield className="h-3 w-3 mr-1" />
          {t('assigned')}
        </Badge>
      </motion.div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="h-28 bg-gradient-to-br from-red-50 to-slate-100 dark:from-red-950/30 dark:to-gray-900 relative">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `linear-gradient(rgba(239,68,68,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(239,68,68,0.15) 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          />
          <div className="absolute top-4 left-4 h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />
          <div className="absolute bottom-4 right-4 h-4 w-4 rounded-lg bg-red-600 flex items-center justify-center">
            <MapPin className="h-2.5 w-2.5 text-white" />
          </div>
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <motion.path
              d="M 40 30 Q 120 80 280 90"
              fill="none"
              stroke={`url(#routeGrad-${request.id})`}
              strokeWidth="3"
              strokeDasharray="8 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2 }}
            />
            <defs>
              <linearGradient id={`routeGrad-${request.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
            </defs>
          </svg>
          <p className="absolute bottom-2 left-3 text-[10px] font-bold bg-white/90 dark:bg-gray-900/90 px-2 py-0.5 rounded">
            {request.distance} · ~{request.urgencyEta}
          </p>
        </div>
        <div className="p-3 flex items-center justify-between text-sm bg-white dark:bg-gray-900">
          <span className="text-gray-500 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {t('routeTo', { hospital: request.hospital })}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <Button className="flex-1" onClick={onNavigate}>
          <Navigation className="h-4 w-4" />
          {t('navigateHospital')}
        </Button>
        <Button variant="outline" className="flex-1" onClick={onContact}>
          <Phone className="h-4 w-4" />
          {t('emergencyContact')}
        </Button>
      </div>
    </motion.div>
  )
}
