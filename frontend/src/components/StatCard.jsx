import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'

export function StatCard({ stat, index }) {
  const { t } = useTranslation()
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="glass-red hover:shadow-lg hover:shadow-red-500/10 transition-all duration-300 group overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <CardContent className="relative p-6">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gradient">{stat.value}</p>
          <p className="mt-2 flex items-center gap-1 text-sm text-green-600 dark:text-green-400 font-medium">
            <TrendingUp className="h-3.5 w-3.5" />
            {stat.change} {t('statChangeMonth')}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
