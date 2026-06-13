import { motion, AnimatePresence } from 'framer-motion'

import { useTranslation } from 'react-i18next'

import { X, Phone, Hospital, User, AlertTriangle } from 'lucide-react'

import { Button } from '@/components/ui/Button'

import { normalizeIndianPhone, toIndianTelUri } from '@/utils/phoneIN'



export function EmergencyContactModal({ request, onClose }) {

  const { t } = useTranslation()



  if (!request) return null



  return (

    <AnimatePresence>

      <motion.div

        initial={{ opacity: 0 }}

        animate={{ opacity: 1 }}

        exit={{ opacity: 0 }}

        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"

        onClick={onClose}

      >

        <motion.div

          initial={{ opacity: 0, scale: 0.92, y: 20 }}

          animate={{ opacity: 1, scale: 1, y: 0 }}

          exit={{ opacity: 0, scale: 0.92, y: 20 }}

          onClick={(e) => e.stopPropagation()}

          className="w-full max-w-md glass rounded-2xl p-6 shadow-2xl border border-red-200/50 dark:border-red-900/50"

        >

          <div className="flex items-center justify-between mb-4">

            <div className="flex items-center gap-2">

              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">

                <AlertTriangle className="h-5 w-5 text-white" />

              </div>

              <h3 className="font-bold text-lg">{t('emergencyContact')}</h3>

            </div>

            <button

              onClick={onClose}

              className="h-9 w-9 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center"

              aria-label={t('close')}

            >

              <X className="h-5 w-5" />

            </button>

          </div>



          <div className="space-y-4 text-sm">

            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">

              <User className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />

              <div>

                <p className="font-semibold">{request.recipientName}</p>

                <p className="text-gray-500 text-xs mt-0.5">{t('recipient')}</p>

              </div>

            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">

              <Hospital className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />

              <div>

                <p className="font-semibold">{request.hospital}</p>

                <p className="text-gray-500">{request.city}</p>

              </div>

            </div>

            <a

              href={toIndianTelUri(request.contact)}

              className="flex items-center gap-3 p-4 rounded-xl gradient-primary text-white font-bold hover:brightness-110 transition-all"

            >

              <Phone className="h-5 w-5" />

              {normalizeIndianPhone(request.contact)}

            </a>

          </div>



          <Button variant="outline" className="w-full mt-6" onClick={onClose}>

            {t('close')}

          </Button>

        </motion.div>

      </motion.div>

    </AnimatePresence>

  )

}


