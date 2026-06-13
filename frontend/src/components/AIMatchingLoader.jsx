import { motion } from 'framer-motion'

import { useTranslation } from 'react-i18next'

import { Brain, Search, Users } from 'lucide-react'

import { Progress } from '@/components/ui/Progress'



export function AIMatchingLoader({ phase, progress, responderCount }) {

  const { t } = useTranslation()



  if (phase === 'searching') {

    return (

      <motion.div

        initial={{ opacity: 0, y: 16 }}

        animate={{ opacity: 1, y: 0 }}

        className="glass rounded-2xl p-8 sm:p-10 text-center border border-violet-200/50 dark:border-violet-900/40"

      >

        <div className="relative mx-auto h-20 w-20 mb-6">

          <motion.div

            className="absolute inset-0 rounded-full border-2 border-violet-300 dark:border-violet-700"

            animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}

            transition={{ duration: 2, repeat: Infinity }}

          />

          <motion.div

            className="absolute inset-2 rounded-full border-2 border-red-300 dark:border-red-800"

            animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}

            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}

          />

          <div className="absolute inset-0 flex items-center justify-center">

            <motion.div

              animate={{ rotate: 360 }}

              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}

            >

              <Search className="h-9 w-9 text-violet-500" />

            </motion.div>

          </div>

        </div>

        <h3 className="text-lg font-bold">{t('searchingDonors')}</h3>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">

          {t('scanningRadius')}

        </p>

        <div className="mt-6 flex justify-center gap-2">

          {[0, 1, 2].map((i) => (

            <motion.div

              key={i}

              className="h-2 w-2 rounded-full bg-violet-500"

              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}

              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}

            />

          ))}

        </div>

      </motion.div>

    )

  }



  return (

    <motion.div

      initial={{ opacity: 0, y: 16 }}

      animate={{ opacity: 1, y: 0 }}

      className="glass rounded-2xl p-8 border border-violet-200/50 dark:border-violet-900/40"

    >

      <div className="flex items-center gap-4 mb-6">

        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-lg">

          <Brain className="h-6 w-6 text-white" />

        </div>

        <div className="flex-1">

          <h3 className="font-bold">{t('aiMatchingProgress')}</h3>

          <p className="text-sm text-gray-500">{t('neuralAnalysis', { progress: Math.round(progress) })}</p>

        </div>

        <div className="flex items-center gap-2 text-sm font-semibold text-green-600 dark:text-green-400">

          <Users className="h-4 w-4" />

          <motion.span

            key={responderCount}

            initial={{ scale: 1.2 }}

            animate={{ scale: 1 }}

          >

            {t('responding', { count: responderCount })}

          </motion.span>

        </div>

      </div>

      <Progress value={progress} indicatorClassName="bg-gradient-to-r from-violet-500 to-fuchsia-500" className="h-2.5" />

      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-gray-500">

        <span>{t('distanceWeight')}</span>

        <span>{t('compatibility')}</span>

        <span>{t('responseScore')}</span>

      </div>

    </motion.div>

  )

}


