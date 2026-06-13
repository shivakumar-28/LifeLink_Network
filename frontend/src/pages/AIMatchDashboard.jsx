import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Brain,
  Sparkles,
  Zap,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  RefreshCw,
  Filter,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Progress } from '@/components/ui/Progress'
import { useEffect, useState } from 'react'
import axios from 'axios'

const priorityColors = {
  critical: 'emergency',
  high: 'default',
  medium: 'outline',
}

export function AIMatchDashboard() {
  const { t } = useTranslation()

  const [matches, setMatches] = useState([])
  const [donors, setDonors] = useState([])

 
  const aiStats = [
  {
    labelKey: 'matchesTodayStat',
    value: matches.length,
    change: '+24%',
    icon: Sparkles,
  },
  {
    labelKey: 'avgCompatibility',
    value: '98%',
    change: '+2.1%',
    icon: TrendingUp,
  },
  {
    labelKey: 'activeDonorsStat',
    value: donors.length,
    changeKey: 'live',
    icon: Users,
  },
  {
    labelKey: 'avgMatchTime',
    value: '4.2s',
    change: '-18%',
    icon: Zap,
  },
]

  const engineMetrics = [
    { labelKey: 'bloodCompatibility', value: 99 },
    { labelKey: 'geographicProximity', value: 96 },
    { labelKey: 'donorAvailability', value: 94 },
    { labelKey: 'medicalHistoryFit', value: 91 },
  ]

  
  axios
  .get('http://127.0.0.1:8000/api/donors/')
  .then((res) => {
    setDonors(res.data)
  })
  .catch((err) => console.error(err))

  

  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/emergency/')
      .then((res) => {
        console.log(res.data)
        setMatches(res.data)
      })
      .catch((err) => console.error(err))

      axios
        .get('http://127.0.0.1:8000/api/donors/')
        .then((res) => {
          console.log("DONORS", res.data)
            console.log(
            donors.map(d => ({
              name: d.full_name,
              blood: d.blood_group
              }))
            )
          setDonors(res.data)
        })
        .catch((err) => console.error(err))
  }, [])

  const aiMatches = matches.map((request) => {
    const matchingDonors = donors.filter(
  (d) => d.blood_group === request.blood_group
)

const donor =
  matchingDonors.length > 0
    ? matchingDonors[request.id % matchingDonors.length]
    : null
  
    return {
      ...request,
      donorName: donor?.full_name || 'No Match Found',
      donorBloodGroup: donor?.blood_group || 'N/A',
      donorPhone: donor?.phone_number || 'N/A',
      score:
        donor?.blood_group === request.blood_group
          ? 98
          : 60,
      eta: `${5 + (request.id % 15)} min`,
}
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50/30 via-white to-red-50/20 dark:from-gray-950 dark:via-gray-950 dark:to-violet-950/20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10"
        >
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-xl shadow-violet-500/30">
              <Brain className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{t('aiMatchDashboard')}</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {t('aiMatchSubtitle')}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" />
              {t('filter')}
            </Button>
            <Button size="sm">
              <RefreshCw className="h-4 w-4" />
              {t('refreshMatches')}
            </Button>
          </div>
        </motion.div>

        {/* AI stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {aiStats.map((stat, i) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="glass overflow-hidden relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <CardContent className="p-6 relative">
                  <stat.icon className="h-6 w-6 text-violet-500 mb-3" />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-500">{t(stat.labelKey)}</p>
                  <Badge variant="organ" className="mt-2">{stat.changeKey ? t(stat.changeKey) : stat.change}</Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Match queue */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Zap className="h-5 w-5 text-violet-500" />
              {t('liveMatchQueue')}
            </h2>
            {aiMatches.map((match, i) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 overflow-hidden group">
                  <div className="h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold">{match.hospital}</h3>
                          <Badge variant={priorityColors[match.priority]}>{t(`status_${match.urgency}`)}</Badge>
                        </div>
                        <div className="text-sm text-gray-500 mt-1 space-y-1">
                            <p>
                              Blood · Donor: <span className="font-medium">{match.donorName}</span>
                            </p>

                            <p>
                              Blood Group: <span className="font-medium">{match.donorBloodGroup}</span>
                            </p>

                            <p>
                              Mobile: <span className="font-medium">{match.donorPhone}</span>
                            </p>
                          </div>
                        <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            eta: {match.eta}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <div className="relative h-20 w-20">
                            <svg className="h-20 w-20 -rotate-90" viewBox="0 0 36 36">
                              <path
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#e5e7eb"
                                strokeWidth="2"
                              />
                              <path
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="url(#gradient)"
                                strokeWidth="2"
                                strokeDasharray={`${match.score}, 100`}
                              />
                              <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="#8b5cf6" />
                                  <stop offset="100%" stopColor="#d946ef" />
                                </linearGradient>
                              </defs>
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-violet-600">
                            {match.score}%
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{t('aiScore')}</p>
                        </div>
                        <Button size="sm">
                          <CheckCircle className="h-4 w-4" />
                          {t('confirm')}
                        </Button>
                      </div>
                    </div>
                    <Progress value={match.score} className="mt-4 h-1.5" indicatorClassName="bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* AI engine panel */}
          <div>
            <Card className="glass sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-violet-500" />
                  {t('aiEngineStatus')}
                </CardTitle>
                <CardDescription>{t('aiEngineVersion')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-950/30">
                  <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
                  <div>
                    <p className="font-semibold text-sm">{t('engineOnline')}</p>
                    <p className="text-xs text-gray-500">{t('processingQueries')}</p>
                  </div>
                </div>
                {engineMetrics.map((metric) => (
                  <div key={metric.labelKey}>
                    <div className="flex justify-between text-sm mb-2">
                      <span>{t(metric.labelKey)}</span>
                      <span className="font-bold text-violet-600">{metric.value}%</span>
                    </div>
                    <Progress value={metric.value} indicatorClassName="bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                  </div>
                ))}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {t('aiEngineNote')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
