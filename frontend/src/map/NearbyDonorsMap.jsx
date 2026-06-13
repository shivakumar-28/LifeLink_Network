import { useMemo, useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  MapPin,
  Search,
  Filter,
  Navigation,
  AlertTriangle,
  User,
  Star,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { nearbyDonors } from '@/data/mockData'

const HOSPITAL_POSITION = [17.3850, 78.4867]

function getDonorPosition(donor, index) {
  if (donor.latitude != null && donor.longitude != null) {
    return [donor.latitude, donor.longitude]
  }
  const distanceKm = parseFloat(donor.distance) || 1
  const angle = (index / 5) * 2 * Math.PI
  const latOffset = (distanceKm / 111) * Math.cos(angle)
  const lngOffset =
    (distanceKm / (111 * Math.cos((HOSPITAL_POSITION[0] * Math.PI) / 180))) * Math.sin(angle)
  return [HOSPITAL_POSITION[0] + latOffset, HOSPITAL_POSITION[1] + lngOffset]
}

function createDonorIcon(status) {
  const bgColor =
    status === 'available' ? '#22c55e' : status === 'responding' ? '#f97316' : '#9ca3af'
  const pulse = status === 'responding' ? 'animation:pulse 2s cubic-bezier(0.4,0,0.6,1) infinite;' : ''
  return L.divIcon({
    className: '',
    html: `<div style="width:40px;height:40px;border-radius:50%;background:${bgColor};border:2px solid white;box-shadow:0 4px 6px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;${pulse}">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>
    </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  })
}

function createHospitalIcon() {
  return L.divIcon({
    className: '',
    html: `<div style="width:48px;height:48px;border-radius:12px;background:#dc2626;box-shadow:0 10px 15px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v4"/><path d="M14 8h-4"/><path d="M18 8v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8"/><path d="M6 8h12"/><path d="M10 12v4"/><path d="M14 12v4"/></svg>
    </div>`,
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -24],
  })
}

export function NearbyDonorsMap() {
  const { t } = useTranslation()
  const [emergencyMode, setEmergencyMode] = useState(true)
  const [filter, setFilter] = useState('all')
  const [donors, setDonors] = useState([])
  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/donors/')
      .then((res) => {
        const mappedDonors = res.data.map((donor) => ({
          id: donor.id,
          name: donor.full_name,
          bloodType: donor.blood_group,
          status: 'available',
          distance: donor.city || 'Unknown',
          rating: 5.0,
          donations: 0,
          latitude: donor.latitude,
          longitude: donor.longitude,
        }))
  
        setDonors(mappedDonors)
      })
      .catch((err) => console.error(err))
  }, [])
  const donorsWithPositions = useMemo(
    () =>
      donors.map((donor, index) => ({
        ...donor,
        position: getDonorPosition(donor, index),
      })),
    [donors]
  )

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col lg:flex-row">
      {/* Map area */}
      <div className="flex-1 relative min-h-[400px] lg:min-h-screen bg-gradient-to-br from-slate-100 to-red-50 dark:from-gray-900 dark:to-red-950/30">
        {emergencyMode && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-4 right-4 z-[1000] mx-auto max-w-md"
          >
            <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3 border-orange-300 dark:border-orange-800 bg-orange-50/90 dark:bg-orange-950/50">
              <AlertTriangle className="h-5 w-5 text-orange-500 animate-pulse" />
              <div className="flex-1">
                <p className="font-semibold text-sm text-orange-800 dark:text-orange-300">{t('mapEmergencyMode')}</p>
                <p className="text-xs text-orange-600 dark:text-orange-400">{t('mapEmergencyDetail')}</p>
              </div>
              <Button variant="emergency" size="sm" onClick={() => setEmergencyMode(false)}>
                {t('dismiss')}
              </Button>
            </div>
          </motion.div>
        )}

        {/* OpenStreetMap via Leaflet */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <MapContainer
            center={HOSPITAL_POSITION}
            zoom={13}
            className="h-full w-full"
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={HOSPITAL_POSITION} icon={createHospitalIcon()}>
              <Popup>
                <span className="font-semibold">Hospital</span>
              </Popup>
            </Marker>
            {donorsWithPositions.map((donor) => (
              <Marker
                key={donor.id}
                position={donor.position}
                icon={createDonorIcon(donor.status)}
              >
                <Popup>
                  <div className="text-sm space-y-1">
                    <p className="font-semibold">{donor.name}</p>
                    <p>{donor.bloodType}</p>
                    <p>{t(`status_${donor.status}`)}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Map controls */}
        <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-[1000]">
          <Button variant="glass" size="icon" className="rounded-full shadow-lg">
            <Navigation className="h-5 w-5" />
          </Button>
          <Button
            variant={emergencyMode ? 'emergency' : 'default'}
            size="icon"
            className="rounded-full shadow-lg"
            onClick={() => setEmergencyMode(!emergencyMode)}
          >
            <AlertTriangle className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Side panel */}
      <div className="w-full lg:w-96 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col max-h-[50vh] lg:max-h-none">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 space-y-3">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-red-500" />
            {t('nearbyDonors')}
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input className="pl-10" placeholder={t('searchPlaceholder')} />
          </div>
          <div className="flex gap-2">
            {['all', 'available', 'O-'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  filter === f ? 'gradient-primary text-white' : 'bg-gray-100 dark:bg-gray-800'
                }`}
              >
                <Filter className="h-3 w-3 inline mr-1" />
                {f === 'all' ? t('filterAllShort') : f === 'available' ? t('filterAvailable') : f}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {donors.map((donor, i) => (
            <motion.div
              key={donor.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="h-11 w-11 rounded-full bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {donor.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold truncate">{donor.name}</p>
                        <Badge
                          variant={
                            donor.status === 'available'
                              ? 'success'
                              : donor.status === 'responding'
                              ? 'emergency'
                              : 'outline'
                          }
                        >
                          {t(`status_${donor.status}`)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                        <span className="font-bold text-red-600">{donor.bloodType}</span>
                        <span>{donor.distance}</span>
                        <span className="flex items-center gap-0.5">
                          <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                          {donor.rating}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{t('donationsCount', { count: donor.donations })}</p>
                    </div>
                  </div>
                  {donor.status === 'available' && (
                    <Button size="sm" className="w-full mt-3">
                      <User className="h-3.5 w-3.5" />
                      {t('requestMatch')}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
