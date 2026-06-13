import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import axios from "axios";

import {
  AlertTriangle,
  Droplets,
  Sparkles,
  MapPin,
  Clock,
  Send,
  Shield,
  Radio,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { PhoneInput } from '@/components/ui/PhoneInput'
import { AIMatchingLoader } from '@/components/AIMatchingLoader'
import { ORGAN_OPTIONS, INDIAN_PHONE_PREFIX } from '@/utils/phoneIN'
import { AvailableDonorsSection } from '@/components/AvailableDonorsSection'
import { EmergencyMapPreview } from '@/components/EmergencyMapPreview'
import { bloodEmergencyDonors, organEmergencyDonors } from '@/data/emergencyDonors'
import { prepareMatchingDonors } from '@/utils/sortDonors'

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const urgencyLevels = [
  { id: 'critical', labelKey: 'urgencyCritical', color: 'emergency', descKey: 'urgencyCriticalDesc' },
  { id: 'high', labelKey: 'urgencyHigh', color: 'default', descKey: 'urgencyHighDesc' },
  { id: 'standard', labelKey: 'urgencyStandard', color: 'outline', descKey: 'urgencyStandardDesc' },
]

const BLOOD_COMPAT = {
  'O-': ['O-'],
  'O+': ['O-', 'O+'],
  'A-': ['O-', 'A-'],
  'A+': ['O-', 'O+', 'A-', 'A+'],
  'B-': ['O-', 'B-'],
  'B+': ['O-', 'O+', 'B-', 'B+'],
  'AB-': ['O-', 'A-', 'B-', 'AB-'],
  'AB+': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
}

function filterBloodDonors(donors, requiredType) {
  const compatible = BLOOD_COMPAT[requiredType] || [requiredType]
  const matched = donors.filter((d) => compatible.includes(d.bloodType))
  return matched.length > 0 ? matched : donors
}

function filterOrganDonors(donors, organNeeded) {
  if (!organNeeded) return donors
  const matched = donors.filter((d) => d.organType === organNeeded)
  return matched.length > 0 ? matched : donors
}

export function EmergencyRequest() {
  const { t } = useTranslation()
  const [requestType, setRequestType] = useState('blood')
  const [bloodType, setBloodType] = useState('O-')
  const [organNeeded, setOrganNeeded] = useState('')
  const [urgency, setUrgency] = useState('critical')
  const [hospital, setHospital] = useState('Metro General Hospital')
  const [contactPhone, setContactPhone] = useState(INDIAN_PHONE_PREFIX.trim())
  const [submitted, setSubmitted] = useState(false)
  const [backendDonors, setBackendDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [matchingPhase, setMatchingPhase] = useState(null)
  const [matchProgress, setMatchProgress] = useState(0)
  const [responderCount, setResponderCount] = useState(0)

  const matchedDonors = useMemo(() => {

  if (backendDonors.length > 0) {

    return backendDonors.map(donor => ({
      id: donor.donor_id,
      name: donor.name,
      bloodGroup: donor.blood_group,
      contact: donor.contact,
      city: donor.city,
      score: donor.score,

      status: donor.status,
      distance: donor.distance,
      eta: donor.eta,
      matchPercentage: donor.matchPercentage,
      responseTime: donor.responseTime
    }))
  }

  return []

}, [backendDonors])

  useEffect(() => {
    if (!submitted) {
      setMatchingPhase(null)
      setMatchProgress(0)
      setResponderCount(0)
      return
    }

    setMatchingPhase('searching')
    setResponderCount(0)

    const searchTimer = setTimeout(() => {
      setMatchingPhase('matching')
      setMatchProgress(0)
    }, 2200)

    return () => clearTimeout(searchTimer)
  }, [submitted])

  useEffect(() => {
    if (matchingPhase !== 'matching') return

    let progress = 0
    const activeCount = matchedDonors.filter((d) => d.status !== 'offline').length

    const interval = setInterval(() => {
      progress = Math.min(100, progress + 8 + Math.random() * 12)
      setMatchProgress(progress)
      setResponderCount(Math.min(activeCount, Math.max(1, Math.floor(progress / 15))))

      if (progress >= 100) {
        clearInterval(interval)
        setMatchingPhase('results')
        setResponderCount(activeCount)
      }
    }, 180)

    return () => clearInterval(interval)
  }, [matchingPhase, matchedDonors])

  const handleSubmit = async (e) => {

    e.preventDefault()
  
    try {
  
      setLoading(true)
  
      const response = await axios.post(
        "http://127.0.0.1:8000/api/emergency/",
        {
          request_type:
            requestType === "blood"
              ? "Blood"
              : "Organ",
  
          blood_group: bloodType,
  
          organ_needed: organNeeded,
  
          urgency: urgency,
  
          hospital: hospital,
  
          contact_phone: contactPhone,
  
          notes: ""
        }
      )
  
      console.log(response.data)
  
      setBackendDonors(
        response.data.matched_donors
      )
  
      setSubmitted(true)
  
      setMatchingPhase('searching')
  
    } catch (error) {
  
      console.error(
        "Emergency Request Error:",
        error
      )
  
    } finally {
  
      setLoading(false)
  
    }
  }

  const showDonors = matchingPhase === 'results'
  const showLoader = submitted && matchingPhase && matchingPhase !== 'results'

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/50 via-white to-red-50/30 dark:from-gray-950 dark:via-gray-950 dark:to-red-950/20">
      <div className={`mx-auto px-4 py-12 sm:px-6 lg:px-8 ${submitted ? 'max-w-7xl' : 'max-w-4xl'}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-xl shadow-orange-500/30 mb-6">
            <AlertTriangle className="h-8 w-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold">{t('emergencyCenterTitle')}</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            {t('emergencyCenterSubtitle')}
          </p>
        </motion.div>

        {submitted ? (
          <div className="space-y-8">
            {/* Broadcast status — preserved */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="glass border-green-200 dark:border-green-900 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-green-500 to-emerald-400" />
                <CardContent className="p-8 sm:p-10 text-center">
                  <motion.div
                    className="h-20 w-20 mx-auto rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center mb-6 relative"
                    animate={{ boxShadow: ['0 0 0 0 rgba(34,197,94,0.4)', '0 0 0 12px rgba(34,197,94,0)', '0 0 0 0 rgba(34,197,94,0.4)'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Shield className="h-10 w-10 text-green-600" />
                    <span className="absolute -top-1 -right-1 flex h-5 w-5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 items-center justify-center">
                        <Radio className="h-3 w-3 text-white" />
                      </span>
                    </span>
                  </motion.div>
                  <h2 className="text-2xl font-bold text-green-700 dark:text-green-400">{t('requestBroadcastActive')}</h2>
                  <p className="mt-3 text-gray-600 dark:text-gray-400">
                    {t('broadcastDetail', {
                      type: requestType === 'organ' ? t('organ') : bloodType,
                      hospital,
                    })}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Badge variant="emergency">{t(`status_${urgency}`)} {t('priority')}</Badge>
                    <Badge variant="success">
                      {showDonors ? t('responders', { count: responderCount }) : t('scanningNetwork')}
                    </Badge>
                    {requestType === 'organ' ? (
                      <>
                        <Badge variant="organ">{t('organMatch')}</Badge>
                        {organNeeded && <Badge variant="organ">{organNeeded}</Badge>}
                      </>
                    ) : (
                      <Badge>{t('required', { type: bloodType })}</Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI matching loader */}
            <AnimatePresence mode="wait">
              {showLoader && (
                <motion.div
                  key={matchingPhase}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <AIMatchingLoader
                    phase={matchingPhase}
                    progress={matchProgress}
                    responderCount={responderCount}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Available donors */}
            <AnimatePresence>
              {showDonors && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <AvailableDonorsSection
                    donors={matchedDonors}
                    variant={requestType === 'organ' ? 'organ' : 'blood'}
                    responderCount={responderCount}
                  />
                  <EmergencyMapPreview
                    donors={matchedDonors}
                    variant={requestType === 'organ' ? 'organ' : 'blood'}
                    requestLocation={hospital}
                  />
                  <div className="mt-8 flex justify-center">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false)
                        setMatchingPhase(null)
                      }}
                    >
                      {t('submitNewRequest')}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
          >
            <Card className="glass overflow-hidden">
              <div className="h-1 gradient-primary" />
              <CardHeader>
                <CardTitle>{t('newEmergencyRequest')}</CardTitle>
                <CardDescription>{t('encryptedFields')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div>
                  <label className="text-sm font-semibold mb-3 block">{t('requestType')}</label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'blood', icon: Droplets, labelKey: 'bloodEmergency' },
                      { id: 'organ', icon: Sparkles, labelKey: 'organEmergency' },
                    ].map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => {
                          setRequestType(type.id)
                          if (type.id === 'blood') setOrganNeeded('')
                        }}
                        className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all ${
                          requestType === type.id
                            ? type.id === 'organ'
                              ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/30'
                              : 'border-red-500 bg-red-50 dark:bg-red-950/30'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <type.icon className={`h-6 w-6 ${type.id === 'organ' ? 'text-purple-500' : 'text-red-500'}`} />
                        <span className="font-semibold">{t(type.labelKey)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {requestType === 'blood' && (
                  <div>
                    <label className="text-sm font-semibold mb-3 block">{t('bloodTypeRequired')}</label>
                    <div className="flex flex-wrap gap-2">
                      {bloodTypes.map((bt) => (
                        <button
                          key={bt}
                          type="button"
                          onClick={() => setBloodType(bt)}
                          className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                            bloodType === bt
                              ? 'gradient-primary text-white shadow-lg'
                              : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200'
                          }`}
                        >
                          {bt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <AnimatePresence>
                  {requestType === 'organ' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-3 overflow-hidden"
                    >
                      <div>
                        <label className="text-sm font-semibold mb-2 block text-purple-800 dark:text-purple-300">
                          {t('selectOrganNeeded')}
                        </label>
                        <Select
                          value={organNeeded}
                          onChange={setOrganNeeded}
                          options={ORGAN_OPTIONS}
                          placeholder={t('chooseOrgan')}
                          variant="organ"
                          required
                        />
                      </div>
                      <div className="rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 p-4 text-sm text-purple-800 dark:text-purple-300">
                        <Sparkles className="h-4 w-4 inline mr-2" />
                        {t('organMatchNote')}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className="text-sm font-semibold mb-3 block">{t('urgencyLevel')}</label>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {urgencyLevels.map((level) => (
                      <button
                        key={level.id}
                        type="button"
                        onClick={() => setUrgency(level.id)}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          urgency === level.id
                            ? 'border-red-500 bg-red-50 dark:bg-red-950/30'
                            : 'border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        <Badge variant={level.color}>{t(level.labelKey)}</Badge>
                        <p className="text-xs text-gray-500 mt-2">{t(level.descKey)}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold mb-2 block">{t('hospitalLocation')}</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        className="pl-10"
                        placeholder={t('hospitalPlaceholder')}
                        value={hospital}
                        onChange={(e) => setHospital(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block">{t('contactNumber')}</label>
                    <PhoneInput
                      value={contactPhone}
                      onChange={setContactPhone}
                      variant={requestType === 'organ' ? 'organ' : 'default'}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-2 block">{t('additionalNotes')}</label>
                  <textarea
                    className="flex min-h-[100px] w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:border-gray-700 dark:bg-gray-900"
                    placeholder={t('notesPlaceholder')}
                  />
                </div>

                <Button type="submit" variant="emergency" size="lg" className="w-full">
                  <Send className="h-5 w-5" />
                  {t('broadcastEmergency')}
                </Button>

                <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                  <Clock className="h-3.5 w-3.5" />
                  {t('avgResponse')}
                </p>
              </CardContent>
            </Card>
          </motion.form>
        )}
      </div>
    </div>
  )
}
