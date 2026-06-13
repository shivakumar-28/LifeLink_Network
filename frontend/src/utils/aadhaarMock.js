/** Mock Aadhaar verification — frontend only; replace with backend later */

export function digitsOnlyAadhaar(value) {
  return String(value ?? '').replace(/\D/g, '').slice(0, 12)
}

export function formatAadhaar(value) {
  const d = digitsOnlyAadhaar(value)
  const parts = []
  for (let i = 0; i < d.length; i += 4) {
    parts.push(d.slice(i, i + 4))
  }
  return parts.join(' ').trim()
}

export function isValidAadhaarFormat(aadhaar) {
  const d = digitsOnlyAadhaar(aadhaar)
  return d.length === 12 && /^[2-9]\d{11}$/.test(d)
}

/** Mock: derive verification token from Aadhaar + DOB (not real UIDAI logic) */
export function mockVerifyAadhaar(aadhaar, dateOfBirth) {
  const aadhaarDigits = digitsOnlyAadhaar(aadhaar)
  if (!isValidAadhaarFormat(aadhaarDigits)) {
    return { success: false, error: 'invalidAadhaar' }
  }
  if (!dateOfBirth) {
    return { success: false, error: 'dobRequired' }
  }

  const dob = new Date(dateOfBirth)
  if (Number.isNaN(dob.getTime())) {
    return { success: false, error: 'invalidDob' }
  }

  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1
  }

  if (age < 18) {
    return { success: false, error: 'underage', age }
  }

  return {
    success: true,
    age,
    maskedAadhaar: `XXXX XXXX ${aadhaarDigits.slice(-4)}`,
    verifiedAt: new Date().toISOString(),
  }
}

export const DONOR_ORGAN_OPTIONS = [
  'Kidney',
  'Liver',
  'Heart',
  'Lungs',
  'Cornea',
  'Pancreas',
]

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export const AVAILABILITY_OPTIONS = [
  { id: 'always', label: 'Always Available' },
  { id: 'weekends', label: 'Weekends Only' },
  { id: 'emergency', label: 'Emergency Only' },
  { id: 'scheduled', label: 'By Appointment' },
]
