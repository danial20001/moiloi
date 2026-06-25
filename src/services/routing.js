export function estimateRoute({ from, to, profile = [] }) {
  const distanceKm = haversineKm(from.lat, from.lon, to.lat, to.lon);
  const walkingMinutes = Math.max(8, Math.round((distanceKm / 2.5) * 60));
  const wheelchairMinutes = Math.max(10, Math.round(walkingMinutes * 1.25));
  const isMobility = profile.includes('mobility');

  return {
    source: 'local-estimate',
    distanceKm: Math.round(distanceKm * 10) / 10,
    estimatedMinutes: isMobility ? wheelchairMinutes : walkingMinutes,
    mode: isMobility ? 'wheelchair-aware walking estimate' : 'walking estimate',
    note: 'Free fallback estimate. Add Google Maps API later for precise route geometry, traffic and places.'
  };
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function toRad(v) { return (v * Math.PI) / 180; }
