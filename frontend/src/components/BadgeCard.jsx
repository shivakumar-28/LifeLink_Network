import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { cn } from '@/utils/cn'

export function BadgeCard({ badge, index }) {
  const Icon = badge.icon
  const unlocked = badge.unlocked

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className={cn(
        'relative rounded-2xl p-5 border transition-all duration-300',
        unlocked
          ? 'glass border-red-200/50 dark:border-red-900/30 hover:shadow-lg hover:shadow-red-500/10'
          : 'bg-gray-50 border-gray-200 opacity-60 dark:bg-gray-900/50 dark:border-gray-800'
      )}
    >
      <div
        className={cn(
          'inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg mb-4',
          badge.color,
          !unlocked && 'grayscale'
        )}
      >
        <Icon className="h-6 w-6" />
      </div>
      <h4 className="font-bold text-sm">{badge.name}</h4>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{badge.description}</p>
      {!unlocked && (
        <div className="absolute top-3 right-3">
          <Lock className="h-4 w-4 text-gray-400" />
        </div>
      )}
      {unlocked && (
        <span className="absolute top-3 right-3 text-xs font-bold text-green-600 dark:text-green-400">✓</span>
      )}
    </motion.div>
  )
}
