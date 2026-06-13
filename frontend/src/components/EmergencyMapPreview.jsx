import { Link } from 'react-router-dom'

import { useTranslation } from 'react-i18next'

import { motion } from 'framer-motion'

import { MapPin, Navigation, Hospital, Droplets, Sparkles } from 'lucide-react'

import { Button } from '@/components/ui/Button'

import { cn } from '@/utils/cn'



export function EmergencyMapPreview({ donors, variant = 'blood', requestLocation = 'Metro General' }) {

  const { t } = useTranslation()

  const isOrgan = variant === 'organ'



  return (

    <motion.section

      initial={{ opacity: 0, y: 24 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ delay: 0.3 }}

      className="mt-10"

    >

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">

        <div>

          <h3 className="text-xl font-bold flex items-center gap-2">

            <MapPin className={cn('h-5 w-5', isOrgan ? 'text-purple-500' : 'text-red-500')} />

            {t('mapPreviewTitle')}

          </h3>

          <p className="text-sm text-gray-500 mt-1">{t('requestOrigin', { location: requestLocation })}</p>

        </div>

        <Link to="/map">

          <Button variant="outline" size="sm">

            <Navigation className="h-4 w-4" />

            {t('openFullMap')}

          </Button>

        </Link>

      </div>



      <div

        className={cn(

          'relative rounded-2xl overflow-hidden border min-h-[220px]',

          isOrgan

            ? 'border-purple-200 dark:border-purple-900 bg-gradient-to-br from-purple-50 to-slate-100 dark:from-purple-950/30 dark:to-gray-900'

            : 'border-red-200 dark:border-red-900 bg-gradient-to-br from-red-50 to-slate-100 dark:from-red-950/30 dark:to-gray-900'

        )}

      >

        <div

          className="absolute inset-0 opacity-40"

          style={{

            backgroundImage: `linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)`,

            backgroundSize: '32px 32px',

          }}

        />



        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">

          <div className="h-10 w-10 rounded-xl bg-red-600 flex items-center justify-center shadow-xl ring-4 ring-white dark:ring-gray-900">

            <Hospital className="h-5 w-5 text-white" />

          </div>

          <p className="absolute top-12 left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap bg-white/90 dark:bg-gray-900/90 px-2 py-0.5 rounded-md shadow">

            {t('mapYou')}

          </p>

        </div>



        {donors.slice(0, 5).map((donor, i) => (

          <motion.div

            key={donor.id}

            initial={{ scale: 0 }}

            animate={{ scale: 1 }}

            transition={{ delay: 0.5 + i * 0.1 }}

            className="absolute z-10"

            style={{

              top: `${donor.lat ?? 20 + i * 10}%`,

              left: `${donor.lng ?? 15 + i * 12}%`,

            }}

          >

            <div

              className={cn(

                'h-8 w-8 rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-gray-900',

                donor.status === 'available'

                  ? isOrgan

                    ? 'bg-purple-500'

                    : 'bg-green-500'

                  : 'bg-orange-500'

              )}

            >

              {isOrgan ? (

                <Sparkles className="h-3.5 w-3.5 text-white" />

              ) : (

                <Droplets className="h-3.5 w-3.5 text-white" />

              )}

            </div>

            {donor.status === 'available' && (

              <span

                className={cn(

                  'absolute inset-0 -m-2 rounded-full animate-ping opacity-40',

                  isOrgan ? 'bg-purple-400' : 'bg-green-400'

                )}

              />

            )}

          </motion.div>

        ))}



        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">

          <span className="glass text-xs font-medium px-2 py-1 rounded-lg">

            {t('mapAvailableCount', { count: donors.filter((d) => d.status === 'available').length })}

          </span>

          <span className="glass text-xs font-medium px-2 py-1 rounded-lg">

            {t('mapMatchedCount', { count: donors.length })}

          </span>

        </div>

      </div>

    </motion.section>

  )

}


