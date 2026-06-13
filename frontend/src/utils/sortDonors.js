const STATUS_WEIGHT = { available: 3, responding: 2, offline: 1 }

/**
 * Sort donors: distance → compatibility → availability → emergency response score
 */
export function sortEmergencyDonors(donors) {
  return [...donors].sort((a, b) => {
    if (a.distanceKm !== b.distanceKm) return a.distanceKm - b.distanceKm
    const matchA = a.aiMatch ?? a.compatibility ?? 0
    const matchB = b.aiMatch ?? b.compatibility ?? 0
    if (matchB !== matchA) return matchB - matchA
    const availA = STATUS_WEIGHT[a.status] ?? 0
    const availB = STATUS_WEIGHT[b.status] ?? 0
    if (availB !== availA) return availB - availA
    return (b.emergencyResponseScore ?? 0) - (a.emergencyResponseScore ?? 0)
  })
}

/**
 * Assign highlight badges to top donors (among available/responding)
 */
export function assignDonorBadges(donors) {
  const active = donors.filter((d) => d.status === 'available' || d.status === 'responding')
  if (active.length === 0) return donors.map((d) => ({ ...d, highlightBadges: [] }))

  const bestMatch = active.reduce((best, d) => {
    const score = d.aiMatch ?? d.compatibility ?? 0
    const bestScore = best.aiMatch ?? best.compatibility ?? 0
    return score > bestScore ? d : best
  }, active[0])

  const nearest = active.reduce((best, d) => (d.distanceKm < best.distanceKm ? d : best), active[0])

  const fastest = active.reduce((best, d) => {
    const eta = d.etaMinutes ?? 999
    const bestEta = best.etaMinutes ?? 999
    return eta < bestEta ? d : best
  }, active[0])

  return donors.map((d) => {
    const highlightBadges = []
    if (d.id === bestMatch.id) highlightBadges.push('best-match')
    if (d.id === nearest.id) highlightBadges.push('nearest')
    if (d.id === fastest.id) highlightBadges.push('fastest')
    return { ...d, highlightBadges }
  })
}

export function prepareMatchingDonors(donors) {
  return assignDonorBadges(sortEmergencyDonors(donors))
}
