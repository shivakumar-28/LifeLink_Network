import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Droplets,
  Sparkles,
  MapPin,
  Hospital,
  Clock,
  Phone,
  Brain,
  Users,
  AlertTriangle,
  X,
  Check,
  FileText,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { AcceptedRequestPanel } from '@/components/AcceptedRequestPanel'
import { PhoneDisplay } from '@/components/PhoneDisplay'
import { cn } from '@/utils/cn'

const LEVEL_VARIANT = {
  critical: 'emergency',
  high: 'default',
  standard: 'outline',
}

function formatTimestamp(ts) {
  try {
    const d = new Date(ts)
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  } catch {
    return ts
  }
}

function CountdownTimer({ initialMinutes, active }) {
  const [minutes, setMinutes] = useState(initialMinutes)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!active || minutes <= 0) return
    const t = setInterval(() => {
      setSeconds((s) => {
        if (s > 0) return s - 1
        setMinutes((m) => Math.max(0, m - 1))
        return 59
      })
    }, 1000)
    return () => clearInterval(t)
  }, [active, minutes])

  if (!active || minutes <= 0) return null

  return (
    <span className="font-mono font-bold text-orange-600 dark:text-orange-400 tabular-nums">
      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </span>
  )
}

export function EmergencyRequestCard({
  request,
  highlighted = false,
  onAccept,
  onReject,
  onNavigate,
  onContact,
  index = 0,
}) {
  const { t } = useTranslation()
  const [dismissing, setDismissing] = useState(false)
  const [justAccepted, setJustAccepted] = useState(false)
  const isOrgan = request.type === 'organ'
  const isAccepted = request.status === 'accepted'
  const isPending = request.status === 'pending'

  const handleReject = () => {
    setDismissing(true)
    setTimeout(() => onReject(request.id), 400)
  }

  const handleAccept = () => {
    setJustAccepted(true)
    onAccept(request.id)
  }

  return (
    <AnimatePresence mode="popLayout">
      {!dismissing && (
        <motion.article
          layout
          id={request.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            boxShadow: highlighted
              ? '0 0 0 2px rgba(239, 68, 68, 0.5), 0 20px 40px -12px rgba(239, 68, 68, 0.2)'
              : undefined,
          }}
          exit={{ opacity: 0, x: -40, scale: 0.95 }}
          transition={{ delay: index * 0.05, duration: 0.35 }}
          className={cn(
            'relative rounded-2xl border backdrop-blur-xl p-5 sm:p-6 transition-shadow',
            isOrgan
              ? 'glass border-purple-200/60 dark:border-purple-900/40 bg-gradient-to-br from-purple-50/60 to-white/80 dark:from-purple-950/25 dark:to-gray-900/80'
              : 'glass border-red-200/60 dark:border-red-900/40 bg-gradient-to-br from-red-50/60 to-white/80 dark:from-red-950/20 dark:to-gray-900/80',
            highlighted && 'ring-2 ring-red-500 ring-offset-2 dark:ring-offset-gray-950'
          )}
        >
          {/* Status bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              {isOrgan ? (
                <Badge variant="organ" className="gap-1">
                  <Sparkles className="h-3 w-3" />
                  {t('organRequest')}
                </Badge>
              ) : (
                <Badge className="gap-1">
                  <Droplets className="h-3 w-3" />
                  {t('bloodRequest')}
                </Badge>
              )}
              <Badge variant={LEVEL_VARIANT[request.emergencyLevel] || 'outline'}>
                {t(`status_${request.emergencyLevel}`)}
              </Badge>
              {request.aiMatched && (
                <Badge variant="organ" className="gap-1 bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                  <Brain className="h-3 w-3" />
                  {t('aiMatchedBadge')}
                </Badge>
              )}
              {request.aiPriority === 'critical' && (
                <Badge variant="emergency">{t('aiPriority')}</Badge>
              )}
              {isAccepted && (
                <Badge variant="success">{t('accepted')}</Badge>
              )}
            </div>
            {isPending && request.countdownMinutes > 0 && (
              <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300">
                <Clock className="h-3.5 w-3.5" />
                {t('window')}{' '}
                <CountdownTimer initialMinutes={request.countdownMinutes} active={isPending} />
              </div>
            )}
          </div>

          <h3 className="text-lg font-bold">{request.recipientName}</h3>

          <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
            <DetailRow
              icon={isOrgan ? Sparkles : Droplets}
              label={isOrgan ? t('organNeeded') : t('bloodGroup')}
              value={isOrgan ? request.organNeeded : request.bloodGroup}
              accent={isOrgan ? 'text-purple-500' : 'text-red-500'}
            />
            <DetailRow icon={Hospital} label={t('hospital')} value={request.hospital} />
            <DetailRow icon={MapPin} label={t('location')} value={`${request.city} · ${request.distance}`} />
            <DetailRow icon={Brain} label={t('aiCompatibility')} value={`${request.aiCompatibility}%`} valueClass="font-bold text-violet-600 dark:text-violet-400" />
            <DetailRow icon={Droplets} label={t('unitsNeeded')} value={String(request.unitsNeeded)} />
            <DetailRow icon={Clock} label={t('urgency')} value={request.urgencyEta} />
            <DetailRow icon={Clock} label={t('requested')} value={formatTimestamp(request.timestamp)} />
            <div className="flex items-start gap-2 sm:col-span-2">
              <Phone className="h-4 w-4 shrink-0 mt-0.5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">{t('contact')}</p>
                <PhoneDisplay number={request.contact} className="text-sm mt-0.5" />
              </div>
            </div>
            <DetailRow icon={Users} label={t('liveRespondersLabel')} value={t('donorsResponding', { count: request.responderCount })} />
          </div>

          <div className="mt-4 p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1 mb-1">
              <FileText className="h-3 w-3" />
              {t('medicalNotes')}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{request.medicalNotes}</p>
          </div>

          {isPending && (
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button
                className={cn('flex-1', isOrgan && 'bg-gradient-to-r from-purple-600 to-indigo-600')}
                onClick={handleAccept}
              >
                <Check className="h-4 w-4" />
                {t('acceptRequest')}
              </Button>
              <Button variant="outline" className="flex-1 border-gray-300" onClick={handleReject}>
                <X className="h-4 w-4" />
                {t('rejectRequest')}
              </Button>
            </div>
          )}

          <AnimatePresence>
            {(isAccepted || justAccepted) && (
              <AcceptedRequestPanel
                request={request}
                onNavigate={() => onNavigate?.(request)}
                onContact={() => onContact?.(request)}
              />
            )}
          </AnimatePresence>

          {isPending && (
            <span
              className={cn(
                'absolute top-4 right-4 h-2.5 w-2.5 rounded-full animate-pulse',
                request.emergencyLevel === 'critical' ? 'bg-red-500' : 'bg-orange-500'
              )}
            />
          )}
        </motion.article>
      )}
    </AnimatePresence>
  )
}

function DetailRow({ icon: Icon, label, value, accent, valueClass }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className={cn('h-4 w-4 shrink-0 mt-0.5', accent || 'text-gray-400')} />
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className={cn('font-medium', valueClass)}>{value}</p>
      </div>
    </div>
  )
}
