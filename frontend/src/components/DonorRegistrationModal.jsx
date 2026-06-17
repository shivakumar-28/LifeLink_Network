import axios from 'axios'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Droplets,
  Sparkles,
  MapPin,
  CheckCircle,
  User,
  Shield,
  Phone,
  Check,
  Heart,
} from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Checkbox } from '@/components/ui/Checkbox'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/utils/cn'
import { extractIndianDigits, formatIndianPhone } from '@/utils/phoneIN'

const DONOR_API = 'http://127.0.0.1:8000/api/donors/'

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const ORGAN_OPTIONS = ['Kidney', 'Liver', 'Cornea', 'Heart', 'Lungs', 'Pancreas']

const STATES = [
  'Telangana',
  'Andhra Pradesh',
  'Karnataka',
  'Tamil Nadu',
  'Maharashtra',
]

const STATE_DISTRICTS = {
  Telangana: ['Hyderabad', 'Warangal', 'Karimnagar', 'Nizamabad'],
  'Andhra Pradesh': ['Vijayawada', 'Visakhapatnam', 'Guntur', 'Nellore'],
  Karnataka: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Thane'],
}

const STEPS = [
  { id: 1, title: 'Personal Details', icon: User },
  { id: 2, title: 'Location', icon: MapPin },
  { id: 3, title: 'Donation Type', icon: Droplets },
  { id: 4, title: 'Declaration', icon: Shield },
]

async function registerDonor(donorData) {
  const token = localStorage.getItem('lifelink_access_token')
  const response = await axios.post(DONOR_API, donorData, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  })
  return response.data
}

function StepProgress({ step }) {
  return (
    <div className="flex items-center justify-center mb-8 px-2">
      {STEPS.map((s, index) => {
        const stepNum = s.id
        const isCompleted = step > stepNum
        const isActive = step === stepNum
        const isLast = index === STEPS.length - 1

        return (
          <div key={stepNum} className="flex items-center">
            <div
              className={cn(
                'h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all shrink-0',
                isCompleted || isActive
                  ? 'bg-red-500 text-white shadow-sm shadow-red-500/30'
                  : 'bg-gray-100 text-gray-400 border border-gray-200'
              )}
            >
              {isCompleted ? <Check className="h-4 w-4" strokeWidth={3} /> : null}
              {!isCompleted && !isActive ? (
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
              ) : null}
              {isActive ? <span className="h-2.5 w-2.5 rounded-full bg-white" /> : null}
            </div>
            {!isLast && (
              <div
                className={cn(
                  'w-10 sm:w-14 h-px mx-1.5 sm:mx-2',
                  isCompleted ? 'bg-red-500' : 'bg-gray-200'
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

function SectionCard({ title, icon: Icon, children }) {
  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-900 mb-5 flex items-center gap-2 text-sm">
        <Icon className="h-4 w-4 text-red-500" />
        {title}
      </h3>
      {children}
    </section>
  )
}

function ToggleSwitch({ checked, onChange, disabled, label, description }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative h-7 w-12 rounded-full transition-colors shrink-0',
          checked ? 'bg-red-500' : 'bg-gray-200',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform',
            checked && 'translate-x-5'
          )}
        />
      </button>
    </div>
  )
}

function validateStep(step, form) {
  const errors = {}

  if (step === 1) {
    if (!form.fullName.trim()) errors.fullName = 'Full name is required.'
    const age = parseInt(form.age, 10)
    if (!form.age) {
      errors.age = 'Age is required.'
    } else if (isNaN(age) || age < 18) {
      errors.age = 'Age must be at least 18.'
    }
    const aadhaarDigits = form.aadhaarNumber.replace(/\D/g, '')
    if (!aadhaarDigits) {
      errors.aadhaarNumber = 'Aadhaar number is required.'
    } else if (aadhaarDigits.length !== 12) {
      errors.aadhaarNumber = 'Aadhaar must be 12 digits.'
    }
    const phoneDigits = extractIndianDigits(form.phoneNumber)
    if (!phoneDigits) {
      errors.phoneNumber = 'Phone number is required.'
    } else if (phoneDigits.length !== 10) {
      errors.phoneNumber = 'Phone invalid. Enter a valid 10-digit number.'
    }
  }

  if (step === 2) {
    if (!form.state) errors.state = 'State is required.'
    if (!form.district) errors.district = 'District is required.'
    if (!form.city.trim()) errors.city = 'City is required.'
  }

  if (step === 3) {
    if (!form.isBloodDonor && !form.isOrganDonor) {
      errors.donationType = 'Select at least one donation type.'
    }
    if (form.isBloodDonor && !form.bloodGroup) {
      errors.bloodGroup = 'Blood group is required.'
    }
    if (form.isOrganDonor && form.organs.length === 0) {
      errors.organs = 'Select at least one organ.'
    }
  }

  return errors
}

export function DonorRegistrationModal({ open, onClose }) {
  const { user, completeDonorRegistration } = useAuth()
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [confirmAge, setConfirmAge] = useState(false)

  const [form, setForm] = useState({
    fullName: user?.name || '',
    age: '',
    aadhaarNumber: '',
    phoneNumber: user?.phone || '',
    state: '',
    district: '',
    city: user?.location || '',
    isBloodDonor: false,
    isOrganDonor: false,
    bloodGroup: user?.bloodType || '',
    organs: [],
  })

  useEffect(() => {
    if (!open) {
      setStep(1)
      setSubmitted(false)
      setLoading(false)
      setFieldErrors({})
      setFormError('')
      setConfirmAge(false)
    }
  }, [open])

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleStateChange = (state) => {
    setForm((prev) => ({ ...prev, state, district: '' }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next.state
      delete next.district
      return next
    })
  }

  const toggleOrgan = (organ) => {
    setForm((prev) => ({
      ...prev,
      organs: prev.organs.includes(organ)
        ? prev.organs.filter((o) => o !== organ)
        : [...prev.organs, organ],
    }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next.organs
      return next
    })
  }

  const resetAndClose = () => {
    setStep(1)
    setForm({
      fullName: user?.name || '',
      age: '',
      aadhaarNumber: '',
      phoneNumber: user?.phone || '',
      state: '',
      district: '',
      city: user?.location || '',
      isBloodDonor: false,
      isOrganDonor: false,
      bloodGroup: user?.bloodType || '',
      organs: [],
    })
    setConfirmAge(false)
    setSubmitted(false)
    onClose?.()
  }

  const goNext = () => {
    const errors = validateStep(step, form)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return
    setStep((s) => Math.min(s + 1, 4))
  }

  const goBack = () => {
    setFieldErrors({})
    setFormError('')
    setStep((s) => Math.max(s - 1, 1))
  }

  const handleSubmit = async () => {
    const errors = { ...validateStep(1, form), ...validateStep(2, form), ...validateStep(3, form) }
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      const firstErrorStep = errors.fullName || errors.age || errors.aadhaarNumber || errors.phoneNumber
        ? 1
        : errors.state || errors.district || errors.city
        ? 2
        : 3
      setStep(firstErrorStep)
      return
    }

    if (!confirmAge) return

    const donorTypes = []
    if (form.isBloodDonor) donorTypes.push('blood')
    if (form.isOrganDonor) donorTypes.push('organ')

    const donorData = {
      full_name: form.fullName.trim(),
      age: parseInt(form.age, 10),
      aadhaar_number: form.aadhaarNumber.replace(/\D/g, ''),
      phone_number: extractIndianDigits(form.phoneNumber),
      state: form.state,
      district: form.district,
      city: form.city.trim(),
      blood_group: form.isBloodDonor ? form.bloodGroup : '',
      is_blood_donor: form.isBloodDonor,
      organs: form.isOrganDonor ? form.organs : [],
    }

    setLoading(true)
    setFormError('')

    try {
      await registerDonor(donorData)

      completeDonorRegistration({
        registered: true,
        donorTypes,
        bloodGroup: form.isBloodDonor ? form.bloodGroup : '',
        availability: '',
        location: `${form.city}, ${form.district}, ${form.state}`,
        emergencyContact: form.phoneNumber,
        organs: form.isOrganDonor ? form.organs : [],
        name: form.fullName.trim(),
        age: parseInt(form.age, 10),
        aadhaarNumber: form.aadhaarNumber.replace(/\D/g, ''),
        aadhaarVerified: true,
      })

      setSubmitted(true)
      setTimeout(resetAndClose, 1800)
    } catch (error) {
      const status = error?.response?.status
      const data = error?.response?.data

      if (status === 401) {
        setFormError('You must be signed in to register as a donor.')
      } else if (data?.detail) {
        setFormError(data.detail)
      } else if (data && typeof data === 'object') {
        const mapped = {}
        if (data.age) mapped.age = Array.isArray(data.age) ? data.age[0] : data.age
        if (data.aadhaar_number) {
          mapped.aadhaarNumber = Array.isArray(data.aadhaar_number)
            ? data.aadhaar_number[0]
            : data.aadhaar_number
        }
        if (data.phone_number) {
          mapped.phoneNumber = Array.isArray(data.phone_number)
            ? data.phone_number[0]
            : data.phone_number
        }
        if (Object.keys(mapped).length > 0) {
          setFieldErrors(mapped)
          setStep(1)
        } else {
          setFormError('Registration failed. Please check your details and try again.')
        }
      } else {
        setFormError('Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const renderError = (field) =>
    fieldErrors[field] ? (
      <p className="mt-1.5 text-xs text-red-500">{fieldErrors[field]}</p>
    ) : null

  const districtOptions = form.state ? STATE_DISTRICTS[form.state] || [] : []

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        onClick={resetAndClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[700px] bg-white rounded-3xl shadow-xl my-4 flex flex-col max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-gray-100 shrink-0">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center">
                <Heart className="h-5 w-5 text-red-500 fill-red-500" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Donor Registration</h2>
                <p className="text-sm text-gray-500">Join LifeLink donor network</p>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="h-9 w-9 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable body */}
          <div className="overflow-y-auto flex-1 px-6 py-5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-track]:bg-transparent">
            {!submitted && <StepProgress step={step} />}

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-14"
              >
                <CheckCircle className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900">Registration Complete</h3>
                <p className="text-gray-500 mt-2 text-sm">You are now registered as a LifeLink donor.</p>
              </motion.div>
            ) : (
              <div className="space-y-5">
                {formError && (
                  <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100">
                    {formError}
                  </p>
                )}

                {/* Step 1: Personal Details */}
                {step === 1 && (
                  <SectionCard title="Personal Details" icon={User}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="sm:col-span-2">
                        <label className="text-xs font-medium text-gray-600 mb-2 block">Full Name</label>
                        <Input
                          value={form.fullName}
                          onChange={(e) => updateForm('fullName', e.target.value)}
                          placeholder="Enter your full name"
                          disabled={loading}
                        />
                        {renderError('fullName')}
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-600 mb-2 block">Age</label>
                        <Input
                          type="number"
                          min="18"
                          value={form.age}
                          onChange={(e) => updateForm('age', e.target.value)}
                          placeholder="18+"
                          disabled={loading}
                        />
                        {renderError('age')}
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-600 mb-2 block">Aadhaar Number</label>
                        <Input
                          type="text"
                          inputMode="numeric"
                          maxLength={12}
                          value={form.aadhaarNumber}
                          onChange={(e) =>
                            updateForm('aadhaarNumber', e.target.value.replace(/\D/g, '').slice(0, 12))
                          }
                          placeholder="12-digit Aadhaar"
                          disabled={loading}
                        />
                        {renderError('aadhaarNumber')}
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-xs font-medium text-gray-600 mb-2 block">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            type="tel"
                            inputMode="numeric"
                            className="pl-10"
                            value={form.phoneNumber}
                            onChange={(e) => updateForm('phoneNumber', formatIndianPhone(e.target.value))}
                            placeholder="+91 98765 43210"
                            disabled={loading}
                          />
                        </div>
                        {renderError('phoneNumber')}
                      </div>
                    </div>
                  </SectionCard>
                )}

                {/* Step 2: Location */}
                {step === 2 && (
                  <SectionCard title="Location" icon={MapPin}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs font-medium text-gray-600 mb-2 block">State</label>
                        <Select
                          value={form.state}
                          onChange={handleStateChange}
                          options={STATES}
                          placeholder="Select state"
                          disabled={loading}
                        />
                        {renderError('state')}
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-600 mb-2 block">District</label>
                        <Select
                          value={form.district}
                          onChange={(v) => updateForm('district', v)}
                          options={districtOptions}
                          placeholder={form.state ? 'Select district' : 'Select state first'}
                          disabled={loading || !form.state}
                        />
                        {renderError('district')}
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-xs font-medium text-gray-600 mb-2 block">City</label>
                        <Input
                          value={form.city}
                          onChange={(e) => updateForm('city', e.target.value)}
                          placeholder="Enter your city"
                          disabled={loading}
                        />
                        {renderError('city')}
                      </div>
                    </div>
                  </SectionCard>
                )}

                {/* Step 3: Donation Type */}
                {step === 3 && (
                  <SectionCard title="Donation Type" icon={Droplets}>
                    <div className="space-y-5">
                      {renderError('donationType')}

                      <div className="space-y-3 rounded-xl border border-gray-100 bg-gray-50/50 p-4">
                        <ToggleSwitch
                          label="Blood Donor"
                          description="Register to donate blood"
                          checked={form.isBloodDonor}
                          disabled={loading}
                          onChange={(checked) => {
                            updateForm('isBloodDonor', checked)
                            if (!checked) updateForm('bloodGroup', '')
                          }}
                        />
                        <ToggleSwitch
                          label="Organ Donor"
                          description="Register to donate organs"
                          checked={form.isOrganDonor}
                          disabled={loading}
                          onChange={(checked) => {
                            updateForm('isOrganDonor', checked)
                            if (!checked) updateForm('organs', [])
                          }}
                        />
                      </div>

                      {form.isBloodDonor && (
                        <div>
                          <label className="text-xs font-medium text-gray-600 mb-2 block">Blood Group</label>
                          <Select
                            value={form.bloodGroup}
                            onChange={(v) => updateForm('bloodGroup', v)}
                            options={BLOOD_GROUPS}
                            placeholder="Select blood group"
                            disabled={loading}
                          />
                          {renderError('bloodGroup')}
                        </div>
                      )}

                      {form.isOrganDonor && (
                        <div>
                          <label className="text-xs font-medium text-gray-600 mb-2 flex items-center gap-1.5">
                            <Sparkles className="h-3.5 w-3.5 text-red-400" />
                            Select Organs
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {ORGAN_OPTIONS.map((organ) => {
                              const selected = form.organs.includes(organ)
                              return (
                                <button
                                  key={organ}
                                  type="button"
                                  onClick={() => toggleOrgan(organ)}
                                  disabled={loading}
                                  className={cn(
                                    'px-3.5 py-2 rounded-xl text-sm font-medium border transition-all',
                                    selected
                                      ? 'border-red-500 bg-red-50 text-red-600 shadow-sm'
                                      : 'border-gray-200 bg-white text-gray-600 hover:border-red-200 hover:text-red-500'
                                  )}
                                >
                                  {organ}
                                </button>
                              )
                            })}
                          </div>
                          {renderError('organs')}
                        </div>
                      )}
                    </div>
                  </SectionCard>
                )}

                {/* Step 4: Declaration */}
                {step === 4 && (
                  <SectionCard title="Declaration" icon={Shield}>
                    <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                      Please confirm the following before completing your registration.
                    </p>
                    <Checkbox
                      id="confirm-age"
                      checked={confirmAge}
                      onChange={(e) => setConfirmAge(e.target.checked)}
                      disabled={loading}
                      label="I confirm I am above 18 years old."
                    />
                  </SectionCard>
                )}
              </div>
            )}
          </div>

          {/* Footer actions */}
          {!submitted && (
            <div className="px-6 py-5 border-t border-gray-100 shrink-0 flex gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={goBack}
                  disabled={loading}
                  className="flex-1 h-12 rounded-xl border-2 border-red-500 text-red-600 font-semibold text-sm hover:bg-red-50 transition-colors disabled:opacity-50"
                >
                  Back
                </button>
              )}
              {step < 4 ? (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={loading}
                  className={cn(
                    'h-12 rounded-xl font-semibold text-sm text-white shadow-md transition-all',
                    'bg-gradient-to-r from-red-500 to-pink-500 hover:brightness-105',
                    step > 1 ? 'flex-1' : 'w-full'
                  )}
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading || !confirmAge}
                  className="flex-1 h-14 rounded-xl font-semibold text-base text-white shadow-md bg-gradient-to-r from-red-500 to-pink-500 hover:brightness-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Spinner size="sm" className="text-white" />
                      Registering...
                    </>
                  ) : (
                    'Complete Registration'
                  )}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
