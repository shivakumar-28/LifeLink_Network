import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Inbox,
  Droplets,
  Sparkles,
  AlertTriangle,
  CheckCircle,
  Users,
  Brain,
  MapPin,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { EmergencyRequestCard } from '@/components/EmergencyRequestCard'
import { EmergencyContactModal } from '@/components/EmergencyContactModal'
import { useRequests } from '@/hooks/useRequests'
import { cn } from '@/utils/cn'

const FILTERS = [
  { id: 'all', labelKey: 'filterAll', icon: Inbox },
  { id: 'blood', labelKey: 'filterBlood', icon: Droplets },
  { id: 'organ', labelKey: 'filterOrgan', icon: Sparkles },
  { id: 'critical', labelKey: 'filterCritical', icon: AlertTriangle },
  { id: 'accepted', labelKey: 'filterAccepted', icon: CheckCircle },
]

export function RequestsPage() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const {
    requests,
    unreadCount,
    highlightId,
    contactModalRequest,
    setContactModalRequest,
    acceptRequest,
    rejectRequest,
    clearHighlight,
  } = useRequests()

  const requestIdFromUrl = searchParams.get('id')

  useEffect(() => {
    if (!requestIdFromUrl) return
    const el = document.getElementById(requestIdFromUrl)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [requestIdFromUrl, requests])

  const activeHighlight = highlightId || requestIdFromUrl

  useEffect(() => {
    if (!activeHighlight) return
    const t = setTimeout(clearHighlight, 4000)
    return () => clearTimeout(t)
  }, [activeHighlight, clearHighlight])

  const filtered = useMemo(() => {
    let list = [...requests]
    switch (filter) {
      case 'blood':
        list = list.filter((r) => r.type === 'blood')
        break
      case 'organ':
        list = list.filter((r) => r.type === 'organ')
        break
      case 'critical':
        list = list.filter((r) => r.emergencyLevel === 'critical')
        break
      case 'accepted':
        list = list.filter((r) => r.status === 'accepted')
        break
      default:
        break
    }
    return list.sort((a, b) => a.distanceKm - b.distanceKm)
  }, [requests, filter])

  const stats = useMemo(() => ({
    blood: requests.filter((r) => r.type === 'blood' && r.status === 'pending').length,
    organ: requests.filter((r) => r.type === 'organ' && r.status === 'pending').length,
    aiMatched: requests.filter((r) => r.aiMatched && r.status === 'pending').length,
    responders: requests.reduce((sum, r) => sum + r.responderCount, 0),
  }), [requests])

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-red-50/20 dark:from-gray-950 dark:via-gray-950 dark:to-red-950/10">
      {/* Header, stats, filters — scroll with page */}
      <div className="border-b border-gray-200/80 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl gradient-primary shadow-lg shadow-red-500/25">
                    <Inbox className="h-5 w-5 text-white" />
                  </span>
                  {t('emergencyRequestsTitle')}
                </h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm max-w-xl">
                  {t('emergencyRequestsSubtitle')}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {unreadCount > 0 && (
                  <Badge variant="emergency" className="px-3 py-1">
                    {t('pending', { count: unreadCount })}
                  </Badge>
                )}
                <Badge variant="success" className="gap-1 px-3 py-1">
                  <Users className="h-3 w-3" />
                  {t('liveResponders', { count: stats.responders })}
                </Badge>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { labelKey: 'bloodRequests', value: stats.blood, icon: Droplets, color: 'text-red-500' },
                { labelKey: 'organRequests', value: stats.organ, icon: Sparkles, color: 'text-purple-500' },
                { labelKey: 'aiMatched', value: stats.aiMatched, icon: Brain, color: 'text-violet-500' },
                { labelKey: 'nearbyActive', value: filtered.filter((r) => r.status === 'pending').length, icon: MapPin, color: 'text-blue-500' },
              ].map((s) => (
                <div key={s.labelKey} className="glass rounded-xl px-4 py-3">
                  <s.icon className={cn('h-4 w-4 mb-1', s.color)} />
                  <p className="text-xl font-bold">{s.value}</p>
                  <p className="text-xs text-gray-500">{t(s.labelKey)}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200',
                    filter === tab.id
                      ? 'gradient-primary text-white shadow-lg shadow-red-500/20'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  {t(tab.labelKey)}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Request cards — same page scroll */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-2xl p-16 text-center"
          >
            <Inbox className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="font-semibold text-lg">{t('noRequestsTitle')}</p>
            <p className="text-sm text-gray-500 mt-2">{t('noRequestsSubtitle')}</p>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">
            {filtered.map((request, index) => (
              <EmergencyRequestCard
                key={request.id}
                request={request}
                index={index}
                highlighted={activeHighlight === request.id}
                onAccept={acceptRequest}
                onReject={rejectRequest}
                onNavigate={() => navigate('/map')}
                onContact={setContactModalRequest}
              />
            ))}
          </div>
        )}
      </div>

      <EmergencyContactModal
        request={contactModalRequest}
        onClose={() => setContactModalRequest(null)}
      />
    </div>
  )
}
