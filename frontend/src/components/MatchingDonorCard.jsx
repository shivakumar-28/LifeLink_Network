import { motion } from 'framer-motion'

import { useTranslation } from 'react-i18next'

import {

  Droplets,

  Sparkles,

  MapPin,

  Clock,

  Phone,

  Brain,

  Trophy,

  Hospital,

  ShieldCheck,

  Zap,

} from 'lucide-react'

import { Button } from '@/components/ui/Button'

import { Badge } from '@/components/ui/Badge'

import { PhoneDisplay } from '@/components/PhoneDisplay'

import { toIndianTelUri } from '@/utils/phoneIN'

import { cn } from '@/utils/cn'



const HIGHLIGHT_KEYS = {

  'best-match': { labelKey: 'bestMatch', className: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300' },

  nearest: { labelKey: 'nearestDonor', className: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' },

  fastest: { labelKey: 'fastestResponse', className: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' },

}



const STATUS_STYLES = {

  available: 'bg-green-500',

  responding: 'bg-orange-500 animate-pulse',

  offline: 'bg-gray-400',

}



export function MatchingDonorCard({ donor, variant = 'blood', index = 0 }) {

  const { t } = useTranslation()

  const isOrgan = variant === 'organ'

  const matchScore =
    donor.matchPercentage ??
    donor.aiMatch ??
    donor.compatibility ??
    donor.score

  const typeLabel = isOrgan
    ? donor.organType
    : donor.bloodGroup



  return (

    <motion.div

      initial={{ opacity: 0, y: 24 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ delay: index * 0.08, duration: 0.4 }}

      whileHover={{ y: -4 }}

      className={cn(

        'relative rounded-2xl p-5 border backdrop-blur-xl transition-shadow duration-300 hover:shadow-xl',

        isOrgan

          ? 'glass border-purple-200/60 dark:border-purple-900/40 hover:shadow-purple-500/10 bg-gradient-to-br from-purple-50/80 to-white/70 dark:from-purple-950/30 dark:to-gray-900/70'

          : 'glass border-red-200/60 dark:border-red-900/40 hover:shadow-red-500/10 bg-gradient-to-br from-red-50/80 to-white/70 dark:from-red-950/20 dark:to-gray-900/70'

      )}

    >

      <div className="absolute top-4 right-4 flex items-center gap-1.5">

        <span className={cn('h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-gray-900', STATUS_STYLES[donor.status])} />

        <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{t(`status_${donor.status}`)}</span>

      </div>



      {donor.highlightBadges?.length > 0 && (

        <div className="flex flex-wrap gap-1.5 mb-3 pr-16">

          {donor.highlightBadges.map((key) => {

            const meta = HIGHLIGHT_KEYS[key]

            if (!meta) return null

            return (

              <span key={key} className={cn('text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full', meta.className)}>

                {t(meta.labelKey)}

              </span>

            )

          })}

        </div>

      )}



      <div className="flex items-start gap-4">

        <div

          className={cn(

            'h-14 w-14 rounded-2xl flex items-center justify-center text-lg font-bold text-white shadow-lg shrink-0',

            isOrgan ? 'bg-gradient-to-br from-purple-500 to-indigo-600' : 'gradient-primary'

          )}

        >

          {donor.avatar}

        </div>

        <div className="flex-1 min-w-0 pr-2">

          <h4 className="font-bold text-lg truncate">{donor.name}</h4>

          <div className="flex items-center gap-2 mt-1 flex-wrap">

            {isOrgan ? (

              <Badge variant="organ" className="gap-1">

                <Sparkles className="h-3 w-3" />

                {typeLabel}

              </Badge>

            ) : (

              <Badge className="gap-1">

                <Droplets className="h-3 w-3" />

                {t('bloodType', { type: typeLabel })}

              </Badge>

            )}

            {isOrgan && donor.medicalVerified && (

              <Badge variant="success" className="gap-1 text-[10px]">

                <ShieldCheck className="h-3 w-3" />

                {t('verified')}

              </Badge>

            )}

          </div>

        </div>

      </div>



      {isOrgan && (

        <div className="mt-4 flex flex-wrap gap-2">

          <span

            className={cn(

              'inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg',

              donor.transplantReady

                ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'

                : 'bg-gray-100 text-gray-600 dark:bg-gray-800'

            )}

          >

            <Zap className="h-3 w-3" />

            {donor.transplantReady ? t('transplantReady') : t('onStandby')}

          </span>

          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">

            {t('organMatchPct', { pct: donor.compatibility })}

          </span>

        </div>

      )}



      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">

        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">

          <MapPin className={cn('h-4 w-4 shrink-0', isOrgan ? 'text-purple-500' : 'text-red-500')} />

          <span>{t('away', { distance: donor.distance })}</span>

        </div>

        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">

          <Clock className="h-4 w-4 shrink-0 text-gray-400" />

          <span>{t('eta', { time: donor.eta })}</span>

        </div>

        <div className="flex items-center gap-2">

          <Brain className="h-4 w-4 text-violet-500 shrink-0" />

          <span className="font-bold text-violet-600 dark:text-violet-400">{t('aiMatchPct', { pct: matchScore })}</span>

        </div>

        <div className="flex items-center gap-2">

          <Trophy className="h-4 w-4 text-amber-500 shrink-0" />

          <span>{t('score', { value: donor.score })}</span>

        </div>

      </div>


        <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
          <Hospital className="h-3.5 w-3.5" />
          <span className="truncate">
            {t('prefersHospital', {
              hospital: donor.city || 'Nearby'
            })}
          </span>
        </div>



      {donor.contact && (

        <div className="mt-2">

          <PhoneDisplay number={donor.contact} className="text-xs" />

        </div>

      )}



      <div className="mt-4 flex gap-2">

        <Button

          size="sm"

          className={cn('flex-1', isOrgan && 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:brightness-110')}

          disabled={donor.status === 'offline' || !donor.contact}

          onClick={() => donor.contact && window.open(toIndianTelUri(donor.contact), '_self')}

        >

          <Phone className="h-4 w-4" />

          {t('contactDonor')}

        </Button>

      </div>



      {donor.status === 'available' && (

        <motion.div

          className={cn('absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl', isOrgan ? 'bg-purple-500' : 'bg-red-500')}

          animate={{ opacity: [0.4, 1, 0.4] }}

          transition={{ duration: 2, repeat: Infinity }}

        />

      )}

    </motion.div>

  )

}


