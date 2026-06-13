import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Hospital,
  Bed,
  Users,
  AlertTriangle,
  Activity,
  Clock,
  CheckCircle,
  Plus,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Progress } from '@/components/ui/Progress'
import { aiMatches } from '@/data/mockData'

const inventory = [
  { type: 'O+', units: 24, capacity: 40, status: 'good' },
  { type: 'O-', units: 3, capacity: 15, status: 'critical' },
  { type: 'A+', units: 18, capacity: 35, status: 'good' },
  { type: 'B+', units: 8, capacity: 25, status: 'low' },
  { type: 'AB+', units: 5, capacity: 20, status: 'low' },
]

export function HospitalPortal() {
  const { t } = useTranslation()

  const headerStats = [
    { labelKey: 'activeBeds', value: '42/60', icon: Bed },
    { labelKey: 'staffOnDuty', value: '28', icon: Users },
    { labelKey: 'pendingRequests', value: '7', icon: AlertTriangle },
    { labelKey: 'matchesToday', value: '23', icon: Activity },
  ]

  const completions = ['completion1', 'completion2', 'completion3']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Hospital className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">{t('hospitalPortal')}</h1>
                <p className="text-white/80">{t('hospitalSubtitle')}</p>
              </div>
            </div>
            <div className="mt-8 grid sm:grid-cols-4 gap-4">
              {headerStats.map((s) => (
                <div key={s.labelKey} className="glass rounded-xl p-4 bg-white/10 border-white/20">
                  <s.icon className="h-5 w-5 mb-2 opacity-80" />
                  <p className="text-2xl font-bold">{s.value}</p>
                  <p className="text-sm text-white/70">{t(s.labelKey)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>{t('bloodInventory')}</CardTitle>
                  <CardDescription>{t('realTimeStock')}</CardDescription>
                </div>
                <Button size="sm">
                  <Plus className="h-4 w-4" />
                  {t('requestSupply')}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {inventory.map((item, i) => (
                  <motion.div
                    key={item.type}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-lg">{item.type}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">{t('units', { current: item.units, capacity: item.capacity })}</span>
                        <Badge
                          variant={
                            item.status === 'critical'
                              ? 'emergency'
                              : item.status === 'low'
                              ? 'default'
                              : 'success'
                          }
                        >
                          {t(`status_${item.status}`)}
                        </Badge>
                      </div>
                    </div>
                    <Progress value={(item.units / item.capacity) * 100} />
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('activeAiMatches')}</CardTitle>
                <CardDescription>{t('incomingAssignments')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiMatches.map((match, i) => (
                  <motion.div
                    key={match.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50"
                  >
                    <div>
                      <p className="font-semibold">{match.patient}</p>
                      <p className="text-sm text-gray-500">{match.type} · {match.donor}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">{match.match}%</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1 justify-end">
                        <Clock className="h-3 w-3" />
                        {match.eta}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-orange-200 dark:border-orange-900 bg-orange-50/50 dark:bg-orange-950/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="h-6 w-6 text-orange-500" />
                  <h3 className="font-bold">{t('criticalAlert')}</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t('criticalAlertDesc')}
                </p>
                <Button variant="emergency" className="w-full mt-4" size="sm">
                  {t('escalateRequest')}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t('recentCompletions')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {completions.map((itemKey) => (
                  <div key={itemKey} className="flex items-center gap-3 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                    <span>{t(itemKey)}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
