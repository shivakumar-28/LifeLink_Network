import { createDonor } from "../api/donorApi";
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Droplets, Sparkles, MapPin, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { PhoneInput } from '@/components/ui/PhoneInput'
import { AadhaarVerification } from '@/components/AadhaarVerification'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/utils/cn'
import {
  AVAILABILITY_OPTIONS,
  BLOOD_GROUPS,
  DONOR_ORGAN_OPTIONS,
} from '@/utils/aadhaarMock'
import { INDIAN_PHONE_PREFIX } from '@/utils/phoneIN'

const DONOR_TYPE_OPTIONS = [
  { id: 'blood', label: 'Blood Donor', icon: Droplets, color: 'red' },
  { id: 'organ', label: 'Organ Donor', icon: Sparkles, color: 'purple' },
  { id: 'both', label: 'Both', icon: HeartIcon, color: 'gradient' },
]

function HeartIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

export function DonorRegistrationModal({ open, onClose }) {
  const { user, completeDonorRegistration } = useAuth()
  const [step, setStep] = useState(1)
  const [donorType, setDonorType] = useState('')
  const [aadhaarData, setAadhaarData] = useState(null)
  const [bloodGroup, setBloodGroup] = useState(user?.bloodType || '')
  const [availability, setAvailability] = useState('')
  const [location, setLocation] = useState(user?.location || '')
  const [emergencyContact, setEmergencyContact] = useState(user?.phone || INDIAN_PHONE_PREFIX.trim())
  const [organs, setOrgans] = useState([])
  const [submitted, setSubmitted] = useState(false)

  const includesBlood = donorType === 'blood' || donorType === 'both'
  const includesOrgan = donorType === 'organ' || donorType === 'both'

  const toggleOrgan = (organ) => {
    setOrgans((prev) =>
      prev.includes(organ) ? prev.filter((o) => o !== organ) : [...prev, organ]
    )
  }

  const resetAndClose = () => {
    setStep(1)
    setDonorType('')
    setAadhaarData(null)
    setSubmitted(false)
    onClose?.()
  }

  const handleSubmit = async () => {

    if (!aadhaarData?.aadhaarVerified) return
  
    const donorTypes =
      donorType === 'both'
        ? ['blood', 'organ']
        : [donorType]
  
    const donorData = {
  
      full_name: aadhaarData?.name || "Unknown",
  
      age: aadhaarData?.age || 18,
  
      aadhaar_number: aadhaarData?.aadhaarNumber || "",
  
      phone_number: emergencyContact,
  
      blood_group: includesBlood ? bloodGroup : "",
  
      city: location,
  
      is_blood_donor: includesBlood,
  
      organs: includesOrgan ? organs : [],
    }
  
    try {
  
      const response = await createDonor(donorData)
  
      console.log(response)
  
      completeDonorRegistration({
        registered: true,
        donorTypes,
        bloodGroup: includesBlood ? bloodGroup : '',
        availability: includesBlood ? availability : '',
        location,
        emergencyContact,
        organs: includesOrgan ? organs : [],
        ...aadhaarData,
      })
  
      setSubmitted(true)
  
      setTimeout(resetAndClose, 1800)
  
    } catch (error) {
  
      console.error(error)
  
      alert("Backend Registration Failed ❌")
    }
  }

  const canProceedStep1 = Boolean(donorType)
  const canProceedStep2 = Boolean(aadhaarData?.aadhaarVerified)
  const canSubmit =
    canProceedStep2 &&
    location.trim() &&
    emergencyContact.trim().length > 8 &&
    (!includesBlood || (bloodGroup && availability)) &&
    (!includesOrgan || organs.length > 0)

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto"
        onClick={resetAndClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl glass rounded-3xl shadow-2xl border border-gray-200/60 dark:border-gray-700/60 my-8 overflow-hidden"
        >
          <div className="h-1 gradient-primary" />
          <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Donor Registration</h2>
                <p className="text-sm text-gray-500 mt-1">Step {step} of 3 · Join the LifeLink donor network</p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="h-9 w-9 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex gap-2 mb-6">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={cn(
                    'h-1.5 flex-1 rounded-full transition-all',
                    step >= s ? 'gradient-primary' : 'bg-gray-200 dark:bg-gray-700'
                  )}
                />
              ))}
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Registration Complete</h3>
                <p className="text-gray-500 mt-2">You are now registered as a LifeLink donor.</p>
              </motion.div>
            ) : (
              <>
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}>
                    <p className="text-sm font-semibold mb-3">Select donor type</p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {DONOR_TYPE_OPTIONS.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setDonorType(type.id)}
                          className={cn(
                            'p-4 rounded-2xl border-2 text-left transition-all hover:scale-[1.02]',
                            donorType === type.id
                              ? type.id === 'organ'
                                ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/30'
                                : type.id === 'blood'
                                ? 'border-red-500 bg-red-50 dark:bg-red-950/30'
                                : 'border-red-500 bg-gradient-to-br from-red-50 to-purple-50 dark:from-red-950/20 dark:to-purple-950/20'
                              : 'border-gray-200 dark:border-gray-700'
                          )}
                        >
                          <type.icon
                            className={cn(
                              'h-6 w-6 mb-2',
                              type.id === 'organ' ? 'text-purple-500' : type.id === 'blood' ? 'text-red-500' : 'text-red-500'
                            )}
                          />
                          <span className="font-semibold text-sm block">{type.label}</span>
                        </button>
                      ))}
                    </div>
                    <Button
                      type="button"
                      className="w-full mt-6"
                      disabled={!canProceedStep1}
                      onClick={() => setStep(2)}
                    >
                      Continue
                    </Button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <AadhaarVerification onVerified={setAadhaarData} />
                    <div className="flex gap-3">
                      <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(1)}>
                        Back
                      </Button>
                      <Button
                        type="button"
                        className="flex-1"
                        disabled={!canProceedStep2}
                        onClick={() => setStep(3)}
                      >
                        Continue
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                    {includesBlood && (
                      <div className="rounded-2xl border border-red-200/60 dark:border-red-900/40 p-4 space-y-4">
                        <h4 className="font-bold text-sm flex items-center gap-2 text-red-600">
                          <Droplets className="h-4 w-4" />
                          Blood Donor Details
                        </h4>
                        <div>
                          <label className="text-xs font-semibold mb-2 block">Blood Group</label>
                          <div className="flex flex-wrap gap-2">
                            {BLOOD_GROUPS.map((bt) => (
                              <button
                                key={bt}
                                type="button"
                                onClick={() => setBloodGroup(bt)}
                                className={cn(
                                  'px-3 py-1.5 rounded-lg text-sm font-bold transition-all',
                                  bloodGroup === bt
                                    ? 'gradient-primary text-white shadow'
                                    : 'bg-gray-100 dark:bg-gray-800'
                                )}
                              >
                                {bt}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold mb-1.5 block">Availability</label>
                          <Select
                            value={availability}
                            onChange={setAvailability}
                            options={AVAILABILITY_OPTIONS.map((o) => ({ value: o.id, label: o.label }))}
                            placeholder="Select availability"
                          />
                        </div>
                      </div>
                    )}

                    {includesOrgan && (
                      <div className="rounded-2xl border border-purple-200/60 dark:border-purple-900/40 p-4 space-y-3">
                        <h4 className="font-bold text-sm flex items-center gap-2 text-purple-600">
                          <Sparkles className="h-4 w-4" />
                          Organ Donation (multi-select)
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {DONOR_ORGAN_OPTIONS.map((organ) => {
                            const selected = organs.includes(organ)
                            return (
                              <button
                                key={organ}
                                type="button"
                                onClick={() => toggleOrgan(organ)}
                                className={cn(
                                  'px-3 py-2 rounded-xl text-sm font-medium border-2 transition-all',
                                  selected
                                    ? 'border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300'
                                    : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                                )}
                              >
                                {organ}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold mb-1.5 block">Location</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            className="pl-10"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="City / area"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold mb-1.5 block">Emergency Contact</label>
                        <PhoneInput value={emergencyContact} onChange={setEmergencyContact} required />
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(2)}>
                        Back
                      </Button>
                      <Button type="button" className="flex-1" disabled={!canSubmit} onClick={handleSubmit}>
                        Complete Registration
                      </Button>
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
