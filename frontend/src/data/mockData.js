export const stats = [
  { label: 'Lives Saved', value: '48,200+', change: '+12%' },
  { label: 'Active Donors', value: '128,400', change: '+8%' },
  { label: 'Hospitals Connected', value: '2,340', change: '+5%' },
  { label: 'AI Matches Today', value: '1,847', change: '+24%' },
]

export const testimonials = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Chief of Emergency Medicine, Metro General',
    quote: 'LifeLink reduced our blood matching time from hours to minutes. The AI routing is a game-changer for trauma cases.',
    avatar: 'SM',
  },
  {
    name: 'James Okonkwo',
    role: 'Blood Donor · Lifeline Hero',
    quote: 'I got an emergency alert at 2 AM. Within 20 minutes I was at the hospital. Knowing I saved a life that night — nothing compares.',
    avatar: 'JO',
  },
  {
    name: 'Priya Sharma',
    role: 'Organ Recipient',
    quote: 'The platform connected me with a compatible donor network across three states. Hope became real because of LifeLink.',
    avatar: 'PS',
  },
]

export const nearbyDonors = [
  { id: 1, name: 'Alex Rivera', bloodType: 'O+', distance: '0.8 km', status: 'available', rating: 4.9, donations: 12 },
  { id: 2, name: 'Maya Chen', bloodType: 'A-', distance: '1.2 km', status: 'available', rating: 5.0, donations: 24 },
  { id: 3, name: 'David Kim', bloodType: 'B+', distance: '2.1 km', status: 'responding', rating: 4.8, donations: 8 },
  { id: 4, name: 'Emma Wilson', bloodType: 'AB+', distance: '2.4 km', status: 'available', rating: 4.7, donations: 16 },
  { id: 5, name: 'Omar Hassan', bloodType: 'O-', distance: '3.0 km', status: 'offline', rating: 4.9, donations: 31 },
]

export const hospitals = [
  { id: 1, name: 'Metro General Hospital', beds: 42, emergency: true, lat: 40, lng: 55, contact: '+91 44 2847 1000' },
  { id: 2, name: 'St. Mary\'s Medical Center', beds: 18, emergency: false, lat: 60, lng: 30, contact: '+91 44 2812 5500' },
  { id: 3, name: 'City Trauma Center', beds: 8, emergency: true, lat: 25, lng: 70, contact: '+91 44 2900 7700' },
]

export const aiMatches = [
  { id: 1, patient: 'Emergency Case #2847', type: 'Blood O-', match: 98, donor: 'Maya Chen', eta: '12 min', priority: 'critical' },
  { id: 2, patient: 'Transplant Queue #112', type: 'Organ Kidney', match: 94, donor: 'Network Pool', eta: '2 days', priority: 'high' },
  { id: 3, patient: 'Surgery Prep #891', type: 'Blood A+', match: 91, donor: 'Alex Rivera', eta: '18 min', priority: 'medium' },
  { id: 4, patient: 'NICU Request #44', type: 'Platelets', match: 89, donor: 'Emma Wilson', eta: '25 min', priority: 'high' },
]

export const donationHistory = [
  { date: '2026-05-15', type: 'Whole Blood', hospital: 'Metro General', impact: '3 lives' },
  { date: '2026-04-02', type: 'Platelets', hospital: 'St. Mary\'s', impact: '2 lives' },
  { date: '2026-02-18', type: 'Emergency O-', hospital: 'City Trauma', impact: '1 life' },
  { date: '2026-01-10', type: 'Whole Blood', hospital: 'Metro General', impact: '3 lives' },
]

export const userProfile = {
  name: 'James Okonkwo',
  email: 'james.okonkwo@email.com',
  phone: '+91 98765 43210',
  bloodType: 'O+',
  location: 'Downtown Metro',
  donationScore: 847,
  livesSaved: 9,
  heroRank: 12,
  totalDonations: 12,
  memberSince: '2024-03',
  organDonor: true,
  emergencyReady: true,
}
