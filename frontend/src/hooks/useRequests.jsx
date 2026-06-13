import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react'
import axios from 'axios'
import { notificationItems as initialNotifications } from '@/data/emergencyRequests'

const RequestsContext = createContext(null)

export function RequestsProvider({ children }) {
  const [requests, setRequests] = useState([])
  const [notifications, setNotifications] = useState(initialNotifications)
  const [highlightId, setHighlightId] = useState(null)
  const [contactModalRequest, setContactModalRequest] = useState(null)

  useEffect(() => {
  axios
    .get('http://127.0.0.1:8000/api/recipients/')
    .then((res) => {

      console.log('API recipients response:', res.data)
      console.log('Recipient phone numbers:', res.data.map((recipient) => recipient.phone_number))

      const formattedRequests = res.data.map((recipient) => ({

        id: `req-${recipient.id}`,

        type:
          recipient.request_type === 'Organ'
            ? 'organ'
            : 'blood',

        status: 'pending',

        recipientName: recipient.full_name,

        bloodGroup: recipient.blood_group,

        organNeeded: recipient.organ_needed,

        hospital: recipient.hospital_name,

        city: recipient.city,

        distanceKm: 1 + (recipient.id % 5),

        distance: `${1 + (recipient.id % 5)} km`,

        emergencyLevel:
          recipient.emergency_level >= 8
            ? 'critical'
            : recipient.emergency_level >= 5
            ? 'high'
            : 'standard',

        unitsNeeded: 1,

        aiCompatibility:
          90 + (recipient.id % 10),

        urgencyEta:
          recipient.emergency_level >= 8
            ? 'Under 30 min'
            : recipient.emergency_level >= 5
            ? 'Within 2 hours'
            : 'Within 4 hours',

        timestamp: recipient.created_at,

        contact: recipient.phone_number || 'Not Available',

        medicalNotes: 'Recipient registered through LifeLink',

        aiMatched: true,

        aiPriority:
          recipient.emergency_level >= 8
            ? 'critical'
            : 'high',

        responderCount: recipient.id % 5,

        countdownMinutes:
          recipient.emergency_level >= 8
            ? 30
            : 120,
      }))

      console.log('Recipients:', formattedRequests)

      setRequests(formattedRequests)
    })
    .catch((err) => {
      console.error(err)
    })
}, [])

  const unreadCount = useMemo(
    () => requests.filter((r) => r.status === 'pending').length,
    [requests]
  )

  const unreadNotifCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  )

  const acceptRequest = useCallback((id) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: 'accepted', acceptedAt: new Date().toISOString(), countdownMinutes: 0 }
          : r
      )
    )
    setNotifications((prev) =>
      prev.map((n) => (n.requestId === id ? { ...n, unread: false } : n))
    )
  }, [])

  const rejectRequest = useCallback((id) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
    setNotifications((prev) => prev.filter((n) => n.requestId !== id))
  }, [])

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
  }, [])

  const openNotification = useCallback((requestId) => {
    setHighlightId(requestId)
    setNotifications((prev) =>
      prev.map((n) => (n.requestId === requestId ? { ...n, unread: false } : n))
    )
  }, [])

  const clearHighlight = useCallback(() => setHighlightId(null), [])

  const value = {
    requests,
    notifications,
    unreadCount,
    unreadNotifCount,
    highlightId,
    contactModalRequest,
    setContactModalRequest,
    acceptRequest,
    rejectRequest,
    markNotificationsRead,
    openNotification,
    clearHighlight,
  }

  return <RequestsContext.Provider value={value}>{children}</RequestsContext.Provider>
}

export function useRequests() {
  const ctx = useContext(RequestsContext)
  if (!ctx) throw new Error('useRequests must be used within RequestsProvider')
  return ctx
}
