import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Users, Droplets, Sparkles } from 'lucide-react'
import { MatchingDonorCard } from '@/components/MatchingDonorCard'
import { cn } from '@/utils/cn'

export function AvailableDonorsSection({ donors, variant = 'blood', responderCount }) {
  const { t } = useTranslation()
  const isOrgan = variant === 'organ'
  const availableCount = donors.filter((d) => d.status === 'available').length

  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
            <span
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg',
                isOrgan ? 'bg-gradient-to-br from-purple-500 to-indigo-600' : 'gradient-primary'
              )}
            >
              {isOrgan ? <Sparkles className="h-5 w-5" /> : <Droplets className="h-5 w-5" />}
            </span>
            {t('availableMatchingDonors')}
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-xl">
            {isOrgan ? t('organDonorsDesc') : t('bloodDonorsDesc')}
          </p>
        </div>
        <div className="flex items-center gap-3 glass rounded-xl px-4 py-3">
          <Users className={cn('h-5 w-5', isOrgan ? 'text-purple-500' : 'text-red-500')} />
          <div>
            <p className="text-sm font-bold">{t('matches', { count: donors.length })}</p>
            <p className="text-xs text-gray-500">
              {t('availableResponding', { available: availableCount, responding: responderCount })}
            </p>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {donors.map((donor, index) => (
          <MatchingDonorCard key={donor.id} donor={donor} variant={variant} index={index} />
        ))}
      </div>
    </motion.section>
  )
}
