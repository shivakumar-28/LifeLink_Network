/** Indian phone number formatting (+91 XXXXX XXXXX) */

export const INDIAN_PHONE_PREFIX = '+91 '
export const INDIAN_PHONE_PLACEHOLDER = '+91 98765 43210'

export const ORGAN_OPTIONS = [
  'Kidney',
  'Liver',
  'Heart',
  'Lungs',
  'Pancreas',
  'Cornea',
  'Bone Marrow',
  'Intestine',
  'Skin Tissue',
]

export function digitsOnly(value) {
  return String(value ?? '').replace(/\D/g, '')
}

/** Extract 10-digit Indian mobile (without country code) */
export function extractIndianDigits(value) {
  let digits = digitsOnly(value)
  if (digits.startsWith('91')) digits = digits.slice(2)
  return digits.slice(0, 10)
}

/** Format as +91 XXXXX XXXXX */
export function formatIndianPhone(value) {
  const digits = extractIndianDigits(value)
  if (!digits) return INDIAN_PHONE_PREFIX.trim()
  if (digits.length <= 5) return `${INDIAN_PHONE_PREFIX}${digits}`
  return `${INDIAN_PHONE_PREFIX}${digits.slice(0, 5)} ${digits.slice(5)}`
}

/** Validate 10-digit Indian mobile (starts with 6–9) */
export function isValidIndianPhone(value) {
  const digits = extractIndianDigits(value)
  return digits.length === 10 && /^[6-9]\d{9}$/.test(digits)
}

/** tel: URI for href */
export function toIndianTelUri(value) {
  const digits = extractIndianDigits(value)
  if (digits.length !== 10) return `tel:+91`
  return `tel:+91${digits}`
}

/** Ensure stored/display string is consistently formatted */
export function normalizeIndianPhone(value) {
  if (!value) return INDIAN_PHONE_PLACEHOLDER
  const digits = extractIndianDigits(value)
  if (digits.length === 10) return formatIndianPhone(digits)
  return formatIndianPhone(value)
}
