import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks/useAuth'
import { useEffect, useState } from "react";

import { motion } from 'framer-motion'

import {

  Heart,

  Brain,

  MapPin,

  Shield,

  Zap,

  ArrowRight,

  Play,

  Droplets,

  Sparkles,

  Activity,

} from 'lucide-react'

import { Button } from '@/components/ui/Button'

import { Card, CardContent } from '@/components/ui/Card'

import { Badge } from '@/components/ui/Badge'

import { StatCard } from '@/components/StatCard'

import { stats } from '@/data/mockData'



const featureKeys = [

  { icon: Brain, titleKey: 'featureAiTitle', descKey: 'featureAiDesc', color: 'from-violet-500 to-purple-600' },

  { icon: Zap, titleKey: 'featureEmergencyTitle', descKey: 'featureEmergencyDesc', color: 'from-orange-500 to-red-600' },

  { icon: MapPin, titleKey: 'featureMapTitle', descKey: 'featureMapDesc', color: 'from-blue-500 to-cyan-500' },

  { icon: Sparkles, titleKey: 'featureOrganTitle', descKey: 'featureOrganDesc', color: 'from-purple-500 to-fuchsia-600' },

]



const statLabelKeys = ['statLivesSaved', 'statActiveDonors', 'statHospitals', 'statAiMatches']



const testimonialKeys = [

  { name: 'Dr. Sarah Mitchell', roleKey: 'testimonial1Role', quoteKey: 'testimonial1Quote', avatar: 'SM' },

  { name: 'James Okonkwo', roleKey: 'testimonial2Role', quoteKey: 'testimonial2Quote', avatar: 'JO' },

  { name: 'Priya Sharma', roleKey: 'testimonial3Role', quoteKey: 'testimonial3Quote', avatar: 'PS' },

]



const floatingVariants = {

  animate: {

    y: [0, -12, 0],

    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },

  },

}



export function LandingPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAuthenticated, openAuth } = useAuth()
  const [backendMessage, setBackendMessage] = useState("")

  useEffect(() => {

    fetch("http://127.0.0.1:8000/api/")
  
      .then((response) => response.json())
  
      .then((data) => {
        setBackendMessage(data.message)
      })
  
      .catch((error) => {
        console.log("Backend Error:", error)
      })
  
  }, [])

  const handleBecomeDonor = () => {
    if (!isAuthenticated) {
      openAuth('signin', { redirect: '/dashboard', intent: 'donor' })
      return
    }
    navigate('/dashboard', { state: { openDonorRegistration: true } })
  }

  return (

    <div className="overflow-hidden">

      <section className="relative gradient-hero min-h-[90vh] flex items-center">

        <div className="absolute inset-0 overflow-hidden pointer-events-none">

          <div className="absolute top-20 left-10 w-72 h-72 bg-red-400/20 rounded-full blur-3xl" />

          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-400/15 rounded-full blur-3xl" />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-3xl" />

        </div>



        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            <motion.div

              initial={{ opacity: 0, x: -40 }}

              animate={{ opacity: 1, x: 0 }}

              transition={{ duration: 0.7 }}

            >

              <Badge variant="emergency" className="mb-6">

                <Activity className="h-3 w-3 mr-1 inline" />

                {t('heroBadge')}

              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">

                {t('heroTitle1')}{' '}

                <span className="text-gradient">{t('heroTitle2')}</span>{' '}

                {t('heroTitle3')}

              </h1>

              <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">

                {t('heroSubtitle')}

              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link to="/emergency">

                  <Button variant="emergency" size="lg">

                    <Zap className="h-5 w-5" />

                    {t('emergencyRequest')}

                  </Button>

                </Link>

                <Button variant="outline" size="lg" type="button" onClick={handleBecomeDonor}>
                  {t('becomeDonor')}
                  <ArrowRight className="h-4 w-4" />
                </Button>

              </div>

              <h2 className="text-xl font-bold text-green-600 mt-6">
                 {backendMessage}
              </h2>

              <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">

                <span className="flex items-center gap-2">

                  <Shield className="h-4 w-4 text-green-500" />

                  {t('hipaaCompliant')}

                </span>

                <span className="flex items-center gap-2">

                  <Heart className="h-4 w-4 text-red-500" />

                  {t('activeDonors')}

                </span>

              </div>

            </motion.div>



            <motion.div

              initial={{ opacity: 0, scale: 0.9 }}

              animate={{ opacity: 1, scale: 1 }}

              transition={{ duration: 0.7, delay: 0.2 }}

              className="relative"

            >

              <div className="relative glass rounded-3xl p-8 glow-red">

                <motion.div variants={floatingVariants} animate="animate" className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 shadow-xl">

                  <div className="flex items-center gap-2">

                    <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />

                    <span className="text-sm font-semibold">{t('liveMatch')}</span>

                  </div>

                  <p className="text-xs text-gray-500 mt-1">{t('liveMatchDetail')}</p>

                </motion.div>



                <div className="aspect-square max-w-md mx-auto relative">

                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-200 dark:border-red-900 animate-spin" style={{ animationDuration: '30s' }} />

                  <div className="absolute inset-8 rounded-full bg-gradient-to-br from-red-500/20 to-rose-500/10 flex items-center justify-center">

                    <Heart className="h-24 w-24 text-red-500 fill-red-500/20" />

                  </div>

                  <motion.div

                    animate={{ rotate: 360 }}

                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}

                    className="absolute inset-0"

                  >

                    {[0, 72, 144, 216, 288].map((deg, i) => (

                      <div

                        key={i}

                        className="absolute w-10 h-10 rounded-full glass flex items-center justify-center text-xs font-bold"

                        style={{

                          top: '50%',

                          left: '50%',

                          transform: `rotate(${deg}deg) translateY(-140px) rotate(-${deg}deg) translate(-50%, -50%)`,

                        }}

                      >

                        {['O+', 'A-', 'B+', 'AB', 'O-'][i]}

                      </div>

                    ))}

                  </motion.div>

                </div>



                <div className="grid grid-cols-3 gap-3 mt-8">

                  {[

                    { icon: Droplets, labelKey: 'blood', color: 'text-red-500' },

                    { icon: Sparkles, labelKey: 'organ', color: 'text-purple-500' },

                    { icon: Brain, labelKey: 'ai', color: 'text-violet-500' },

                  ].map((item) => (

                    <div key={item.labelKey} className="text-center p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">

                      <item.icon className={`h-5 w-5 mx-auto ${item.color}`} />

                      <p className="text-xs font-medium mt-1">{t(item.labelKey)}</p>

                    </div>

                  ))}

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>



      <section className="py-20 bg-white dark:bg-gray-950">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {stats.map((stat, i) => (

              <StatCard key={stat.label} stat={{ ...stat, label: t(statLabelKeys[i]) }} index={i} />

            ))}

          </div>

        </div>

      </section>



      <section className="py-24 bg-gray-50 dark:bg-gray-900/50">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div

            initial={{ opacity: 0, y: 20 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            className="text-center max-w-2xl mx-auto mb-16"

          >

            <Badge className="mb-4">{t('platformFeatures')}</Badge>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">

              {t('featuresTitle1')} <span className="text-gradient">{t('featuresTitle2')}</span>

            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400">

              {t('featuresSubtitle')}

            </p>

          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">

            {featureKeys.map((feature, i) => (

              <motion.div

                key={feature.titleKey}

                initial={{ opacity: 0, y: 24 }}

                whileInView={{ opacity: 1, y: 0 }}

                viewport={{ once: true }}

                transition={{ delay: i * 0.1 }}

              >

                <Card className="h-full hover:shadow-xl transition-all duration-300 group overflow-hidden">

                  <CardContent className="p-8">

                    <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-white shadow-lg mb-6 group-hover:scale-110 transition-transform`}>

                      <feature.icon className="h-7 w-7" />

                    </div>

                    <h3 className="text-xl font-bold">{t(feature.titleKey)}</h3>

                    <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">{t(feature.descKey)}</p>

                  </CardContent>

                </Card>

              </motion.div>

            ))}

          </div>

        </div>

      </section>



      <section className="py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div

            initial={{ opacity: 0, scale: 0.98 }}

            whileInView={{ opacity: 1, scale: 1 }}

            viewport={{ once: true }}

            className="relative overflow-hidden rounded-3xl gradient-primary p-12 sm:p-16 text-center text-white"

          >

            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtcGFjaXR5PSIwLjA1Ij48cGF0aCBkPSJNMzYgMzRoLTJWMjBoMnYyem0wIDE2aC0ydjJoMnYtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />

            <div className="relative">

              <h2 className="text-3xl sm:text-4xl font-bold">{t('ctaTitle')}</h2>

              <p className="mt-4 text-white/90 max-w-xl mx-auto text-lg">

                {t('ctaSubtitle')}

              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">

                <Link to="/emergency">

                  <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 shadow-xl">

                    <Zap className="h-5 w-5" />

                    {t('startEmergencyRequest')}

                  </Button>

                </Link>

                <Link to="/map">

                  <Button variant="glass" size="lg" className="border-white/30 text-white">

                    <MapPin className="h-5 w-5" />

                    {t('viewDonorMap')}

                  </Button>

                </Link>

              </div>

            </div>

          </motion.div>

        </div>

      </section>



      <section className="py-24 bg-gray-50 dark:bg-gray-900/50">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">

            <h2 className="text-3xl font-bold">{t('testimonialsTitle')}</h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400">{t('testimonialsSubtitle')}</p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {testimonialKeys.map((item, i) => (

              <motion.div

                key={item.name}

                initial={{ opacity: 0, y: 20 }}

                whileInView={{ opacity: 1, y: 0 }}

                viewport={{ once: true }}

                transition={{ delay: i * 0.1 }}

              >

                <Card className="h-full glass">

                  <CardContent className="p-8">

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic">&ldquo;{t(item.quoteKey)}&rdquo;</p>

                    <div className="mt-6 flex items-center gap-4">

                      <div className="h-12 w-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold">

                        {item.avatar}

                      </div>

                      <div>

                        <p className="font-semibold">{item.name}</p>

                        <p className="text-sm text-gray-500">{t(item.roleKey)}</p>

                      </div>

                    </div>

                  </CardContent>

                </Card>

              </motion.div>

            ))}

          </div>

        </div>

      </section>



      <section className="py-16">

        <div className="mx-auto max-w-4xl px-4 text-center">

          <button className="group inline-flex items-center gap-3 glass rounded-2xl px-8 py-4 hover:shadow-lg transition-all">

            <div className="h-12 w-12 rounded-full gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">

              <Play className="h-5 w-5 text-white ml-0.5" />

            </div>

            <span className="font-semibold">{t('watchDemo')}</span>

          </button>

        </div>

      </section>

    </div>

  )

}


