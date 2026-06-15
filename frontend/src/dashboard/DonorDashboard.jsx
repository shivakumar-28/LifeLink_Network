import axios from 'axios'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks/useAuth'
import { motion } from 'framer-motion'
import {
  Heart,
  Trophy,
  TrendingUp,
  Calendar,
  MapPin,
  Zap,
  ArrowRight,
  Activity,
  Sparkles,
  ShieldCheck,
  Droplets,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Progress } from '@/components/ui/Progress'
import { BadgeCard } from '@/components/BadgeCard'
import { badges } from '@/data/badges'

export function DonorDashboard() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const authPrompted = useRef(false)
  const { isAuthenticated, user, openAuth, openDonorRegistration } = useAuth()
  console.log("Logged User:", user)
  const [donorData, setDonorData] = useState(null)
  const [historyData, setHistoryData] = useState([])

  const dynamicBadges = badges.map((badge) => ({
    ...badge,
    unlocked: Boolean(donorData?.badges?.includes(badge.id)),
  }))

  const totalDonations = historyData.length

const livesSaved = totalDonations * 3

const donationScore = totalDonations * 100

const heroRank =
  totalDonations >= 25
    ? 1
    : totalDonations >= 15
    ? 5
    : totalDonations >= 10
    ? 10
    : 20

const profile = donorData
  ? {
      name: donorData.full_name,
      bloodType: donorData.blood_group,
      city: donorData.city,
      phone: donorData.phone_number,
      organDonor: donorData.organs?.length > 0,

      donationScore,
      livesSaved,
      heroRank,
      totalDonations,
    }
  : {}

  const nextRankProgress = Math.min(100, Math.max(0, ((profile.heroRank - 1) / 20) * 100))
  const donorProfile = user?.donorProfile
  
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/donors/me/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("lifelink_access_token")}`
        }
      })
      .then((res) => {
        setDonorData(res.data)
        console.log(res.data)
      })
      .catch((err) => console.error(err))
  }, [])

  useEffect(() => {
  if (!donorData?.id) return
  axios
    .get(`http://127.0.0.1:8000/api/donation-history/?donor=${donorData.id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("lifelink_access_token")}`
      }
    })
    .then((res) => {
      setHistoryData(res.data)
      console.log("Donation History:", res.data)
    })
    .catch((err) => console.error(err))
  }, [donorData?.id])

  useEffect(() => {
    if (isAuthenticated) {
      authPrompted.current = false
      return
    }
    if (!authPrompted.current) {
      authPrompted.current = true
      openAuth('signin', { redirect: '/dashboard' })
    }
  }, [isAuthenticated, openAuth])

  useEffect(() => {
    if (location.state?.openDonorRegistration) {
      openDonorRegistration()
      navigate(location.pathname, { replace: true, state: {} })
    }
  }, [location.state, location.pathname, openDonorRegistration, navigate])

  if (!donorData) {
  return (
    <div className="p-10 text-center">
      Loading donor data...
    </div>
  )
}

  if (!isAuthenticated) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 px-4 bg-gray-50 dark:bg-gray-950">
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center max-w-md">
          {t('dashboardSignInPrompt', {
            defaultValue: 'Sign in to view your donor dashboard, stats, and achievements.',
          })}
        </p>
        <Button onClick={() => openAuth('signin', { redirect: '/dashboard' })}>
          {t('signIn', { defaultValue: 'Sign In' })}
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 lg:pt-8">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">{t('donorDashboard')}</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {t('welcomeBack', { name: profile.name?.split(' ')[0] || 'Donor' })}
            </p>
          </div>
          <div className="mt-2 text-sm text-gray-500 space-y-1">
            <p>Blood Group: {profile.bloodType}</p>
            <p>City: {profile.city}</p>
            <p>Phone: {profile.phone}</p>
          </div>
          <div className="flex gap-3">
            <Link to="/emergency">
              <Button variant="emergency" size="sm">
                <Zap className="h-4 w-4" />
                {t('emergency')}
              </Button>
            </Link>
            <Link to="/profile">
              <Button variant="outline" size="sm">
                {t('viewProfile')}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="glass-red overflow-hidden">
            <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-red-500" />
                  {donorProfile?.registered ? 'Donor Profile Active' : 'Become a LifeLink Donor'}
                </h3>
                <p className="text-sm text-gray-500 mt-1 max-w-xl">
                  {donorProfile?.registered
                    ? `Registered as ${donorProfile.donorTypes?.join(' & ')} donor · Aadhaar verified`
                    : 'Complete donor registration with Aadhaar age verification (18+ required).'}
                </p>
                {donorProfile?.registered && donorProfile.organs?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {donorProfile.organs.map((organ) => (
                      <Badge key={organ} variant="organ" className="text-xs">
                        <Sparkles className="h-3 w-3 mr-0.5" />
                        {organ}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <Button onClick={openDonorRegistration} variant={donorProfile?.registered ? 'outline' : 'default'}>
                <ShieldCheck className="h-4 w-4" />
                {donorProfile?.registered ? 'Update Registration' : 'Register as Donor'}
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { labelKey: 'donationScore', value: profile.donationScore, icon: TrendingUp, color: 'text-red-500' },
            { labelKey: 'livesSaved', value: profile.livesSaved, icon: Heart, color: 'text-rose-500' },
            { labelKey: 'heroRank', value: `#${profile.heroRank}`, icon: Trophy, color: 'text-amber-500' },
            { labelKey: 'totalDonations', value: profile.totalDonations, icon: Activity, color: 'text-green-500' },
          ].map((stat, i) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="glass-red">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    <Badge variant="success">+12%</Badge>
                  </div>
                  <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{t(stat.labelKey)}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Hero ranking */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  {t('heroRankingSystem')}
                </CardTitle>
                <CardDescription>{t('heroRankingDesc', { rank: profile.heroRank })}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{t('progressToRank', { rank: profile.heroRank - 1 })}</span>
                    <span className="font-bold text-red-600">{Math.round(nextRankProgress)}%</span>
                  </div>
                  <Progress value={nextRankProgress} />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { tierKey: 'tierBronze', rangeKey: 'tierRangeLow', active: false },
                    { tierKey: 'tierSilver', rangeKey: 'tierRangeMid', active: false },
                    { tierKey: 'tierGold', rangeKey: 'tierRangeTop', active: true },
                  ].map((tier) => (
                    <div
                      key={tier.tierKey}
                      className={`p-4 rounded-xl text-center border-2 ${
                        tier.active
                          ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30'
                          : 'border-gray-200 dark:border-gray-700 opacity-50'
                      }`}
                    >
                      <Trophy className={`h-6 w-6 mx-auto ${tier.active ? 'text-amber-500' : 'text-gray-400'}`} />
                      <p className="font-bold mt-2">{t(tier.tierKey)}</p>
                      <p className="text-xs text-gray-500">{t(tier.rangeKey)}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Donation history */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-red-500" />
                  {t('donationHistory')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {historyData.map((d, i) => (
                    <motion.div
                      key={d.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50"
                    >
                      <div>
                        <p className="font-semibold">{d.donation_type}</p>
                        <p className="text-sm text-gray-500">{d.hospital}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">{d.impact}</p>
                        <p className="text-xs text-gray-400">{d.donation_date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick actions + status */}
          <div className="space-y-6">
            <Card className="glass-red">
              <CardContent className="p-6">
                <h3 className="font-bold mb-4">{t('availabilityStatus')}</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-green-50 dark:bg-green-950/30">
                    <span className="text-sm font-medium">{t('emergencyReady')}</span>
                    <Badge variant={donorProfile?.donorTypes?.includes('blood') || profile.emergencyReady ? 'success' : 'outline'}>
                      {donorProfile?.donorTypes?.includes('blood') || profile.emergencyReady ? t('active') : '—'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-purple-50 dark:bg-purple-950/30">
                    <span className="text-sm font-medium">{t('organDonor')}</span>
                    <Badge variant={donorProfile?.donorTypes?.includes('organ') || profile.organDonor ? 'organ' : 'outline'}>
                      {donorProfile?.donorTypes?.includes('organ') || profile.organDonor ? t('registered') : '—'}
                    </Badge>
                  </div>
                </div>
                <Link to="/map" className="block mt-4">
                  <Button variant="outline" className="w-full">
                    <MapPin className="h-4 w-4" />
                    {t('viewOnMap')}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t('recentBadges')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {dynamicBadges
                  .filter((b) => b.unlocked)
                  .slice(0, 4)
                  .map((badge, i) => (
                    <BadgeCard key={badge.id} badge={badge} index={i} />
                ))}
                <Link to="/profile">
                  <Button variant="ghost" size="sm" className="w-full">
                    {t('viewAllBadges')}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* All badges preview */}
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-6">{t('achievementBadges')}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {dynamicBadges.map((badge, i) => (
              <BadgeCard key={badge.id} badge={badge} index={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
