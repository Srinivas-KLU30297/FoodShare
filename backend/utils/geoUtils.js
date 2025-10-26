// Calculate distance between two coordinates using Haversine formula
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371 // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c // Distance in km
}

// Find users within radius
export const findUsersInRadius = (centerLat, centerLon, users, radiusKm = 5) => {
  return users.filter(user => {
    if (!user.latitude || !user.longitude) return false
    const distance = calculateDistance(centerLat, centerLon, user.latitude, user.longitude)
    return distance <= radiusKm
  }).map(user => ({
    ...user,
    distance: calculateDistance(centerLat, centerLon, user.latitude, user.longitude)
  }))
}
