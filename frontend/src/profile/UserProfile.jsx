import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks/useAuth'
import { motion } from 'framer-motion'
import {
  Heart,
  Trophy,
  Mail,
  Phone,
  MapPin,
  Droplets,
  Shield,
  Calendar,
  ArrowLeft,
  Edit,
  Share2,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import { BadgeCard } from '@/components/BadgeCard'
import { badges } from '@/data/badges'

export function UserProfile() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAuthenticated, user, openAuth, openDonorRegistration } = useAuth()
  const profile = user
  const [donorData, setDonorData] = useState(null)
  console.log("Profile User:", user)
  console.log("Donor Data:", donorData)
  console.log("Donor Badges:", donorData?.badges)
  const dynamicBadges = badges.map((badge) => ({
    ...badge,
    unlocked: Boolean(donorData?.badges?.includes(badge.id)),
  }))
  const scoreProgress =
  ((donorData?.donation_score || 0) / 1000) * 100

  useEffect(() => {
    if (!isAuthenticated) {
      openAuth('signin', { redirect: '/profile' })
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, openAuth, navigate])

  useEffect(() => {
  axios
    .get("http://127.0.0.1:8000/api/donors/me/", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("lifelink_access_token")}`
      }
    })
    .then((res) => {
      console.log("Donor Profile:", res.data)
      setDonorData(res.data)
    })
    .catch((err) => {
      console.error("Error fetching donor profile:", err)
      setDonorData(null)
    })
  }, [])

  if (!donorData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Profile...
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center px-4">
        <p className="text-sm text-gray-500">Please sign in to view your profile.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Fullscreen hero */}
      <section className="relative min-h-[50vh] gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent dark:from-gray-950" />
        <Link
          to="/dashboard"
          className="absolute top-6 left-6 z-10 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-600 dark:text-gray-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToDashboard')}
        </Link>
        <div className="absolute top-6 right-6 z-10 flex gap-2">
          <Button variant="glass" size="icon">
            <Share2 className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Edit className="h-4 w-4" />
          </Button>
        </div>

        <div className="relative mx-auto max-w-4xl px-4 pt-24 pb-16 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block"
          >
            <div className="relative mx-auto">
              <div className="h-32 w-32 mx-auto rounded-full gradient-primary flex items-center justify-center text-4xl font-bold text-white shadow-2xl shadow-red-500/40 ring-4 ring-white dark:ring-gray-900">
                {user?.initials || 'JO'}
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                <Badge variant="gold" className="px-3 py-1">
                  <Trophy className="h-3 w-3 mr-1" />
                  {t('heroRank')} #{donorData?.hero_rank || 999}
                </Badge>
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 text-3xl sm:text-4xl font-bold"
          >
            {donorData?.full_name || profile.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-2 text-gray-600 dark:text-gray-400 flex items-center justify-center gap-4 flex-wrap"
          >
            <span className="flex items-center gap-1"><Droplets className="h-4 w-4 text-red-500" />{donorData?.blood_group || profile.bloodType}</span>
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{donorData?.city || profile.location}</span>
            <span className="flex items-center gap-1"><Mail className="h-4 w-4" />{profile.email}</span>
            {profile.phone && (
              <span className="flex items-center gap-1">
                <Phone className="h-4 w-4 text-red-500" />
                {donorData?.phone_number || profile.phone}
              </span>
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-6"
          >
            {[
              { labelKey: 'livesSaved', value: donorData?.lives_saved || 0, icon: Heart },
              { labelKey: 'donationScore', value: donorData?.donation_score || 0, icon: Trophy },
              { labelKey: 'totalDonations', value: donorData?.total_donations || 0, icon: Shield },
              { labelKey: 'memberSince',value: donorData?.created_at?.slice(0, 10) || profile.memberSince, icon: Calendar },
            ].map((item) => (
              <div key={item.labelKey} className="glass rounded-2xl px-6 py-4 min-w-[120px]">
                <item.icon className="h-5 w-5 text-red-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{item.value}</p>
                <p className="text-xs text-gray-500 mt-1">{t(item.labelKey)}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Profile content */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 -mt-8">
        {!user?.donorProfile?.registered && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-red-200/40 dark:border-red-900/40"
          >
            <div>
              <p className="font-bold">Register as a donor</p>
              <p className="text-sm text-gray-500 mt-1">Blood, organ, or both — with Aadhaar age verification.</p>
            </div>
            <Button onClick={openDonorRegistration}>Start Donor Registration</Button>
          </motion.div>
        )}
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8"
          >
            <h2 className="text-xl font-bold mb-6">{t('donationScoreProgress')}</h2>
            <div className="flex items-end justify-between mb-4">
              <span className="text-4xl font-bold text-gradient">{profile.donationScore}</span>
              <span className="text-sm text-gray-500">{t('eliteTarget')}</span>
            </div>
            <Progress value={scoreProgress} className="h-3" />
            <p className="text-sm text-gray-500 mt-4">
              {t('pointsToLegend', { points: 1000 - profile.donationScore })}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8"
          >
            <h2 className="text-xl font-bold mb-6">{t('donationHistory')}</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
             {[].map((d) => (
                <div key={d.date} className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div>
                    <p className="font-medium">{d.type}</p>
                    <p className="text-sm text-gray-500">{d.hospital}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="success">{d.impact}</Badge>
                    <p className="text-xs text-gray-400 mt-1">{d.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold mb-2">{t('achievementBadges')}</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {t('badgesUnlocked', { unlocked: dynamicBadges.filter((b) => b.unlocked).length, total: dynamicBadges.length })}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {dynamicBadges.map((badge, i) => (
              <BadgeCard key={badge.id} badge={badge} index={i} />
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
