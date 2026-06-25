const GOOGLE_ROUTES_URL = 'https://routes.googleapis.com/directions/v2:computeRoutes';
const GOOGLE_TEXT_SEARCH_URL = 'https://places.googleapis.com/v1/places:searchText';

export function hasGoogleMapsKey() {
  return Boolean((process.env.GOOGLE_MAPS_API_KEY || '').trim());
}

function mapsKey() {
  const key = (process.env.GOOGLE_MAPS_API_KEY || '').trim();
  if (!key) throw new Error('Missing GOOGLE_MAPS_API_KEY in .env');
  return key;
}

export async function getGoogleRoute({ from, to, profile = [] }) {
  const key = mapsKey();

  const response = await fetch(GOOGLE_ROUTES_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'routes.distanceMeters,routes.duration,routes.localizedValues'
    },
    body: JSON.stringify({
      origin: {
        location: {
          latLng: {
            latitude: Number(from.lat),
            longitude: Number(from.lon)
          }
        }
      },
      destination: {
        location: {
          latLng: {
            latitude: Number(to.lat),
            longitude: Number(to.lon)
          }
        }
      },
      travelMode: 'WALK',
      computeAlternativeRoutes: false,
      languageCode: 'en'
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.error?.message || `Google Routes failed with ${response.status}`;
    throw new Error(message);
  }

  const first = data.routes?.[0];
  if (!first) throw new Error('Google Routes returned no route');

  const seconds = parseDurationSeconds(first.duration);
  const minutes = Math.max(1, Math.round(seconds / 60));
  const distanceKm = Math.round((Number(first.distanceMeters || 0) / 1000) * 10) / 10;
  const isMobility = profile.includes('mobility');

  return {
    source: 'google-routes',
    distanceKm,
    estimatedMinutes: isMobility ? Math.round(minutes * 1.15) : minutes,
    mode: isMobility ? 'Google walking route + wheelchair buffer' : 'Google walking route',
    localizedDistance: first.localizedValues?.distance?.text || `${distanceKm} km`,
    localizedDuration: first.localizedValues?.duration?.text || `${minutes} min`,
    note: 'Live Google Routes API result.'
  };
}

export async function getGooglePlacesContext({ destination, city = 'Hanoi' }) {
  const key = mapsKey();
  const lat = Number(destination.lat);
  const lon = Number(destination.lon);
  const placeLabel = `${destination.name || destination.title || 'destination'}, ${city}`;

  const searches = [
    {
      kind: 'breakfast',
      label: 'Breakfast stop',
      query: `wheelchair accessible breakfast cafe near ${placeLabel}`
    },
    {
      kind: 'medical',
      label: 'Medical help nearby',
      query: `hospital or clinic near ${placeLabel}`
    },
    {
      kind: 'restroom',
      label: 'Toilet / rest stop',
      query: `accessible toilet near ${placeLabel}`
    }
  ];

  const settled = await Promise.allSettled(
    searches.map((item) => textSearchFirst({ key, query: item.query, lat, lon }))
  );

  const places = {};
  settled.forEach((result, index) => {
    const item = searches[index];
    places[item.kind] = {
      label: item.label,
      query: item.query,
      ok: result.status === 'fulfilled' && Boolean(result.value),
      place: result.status === 'fulfilled' ? result.value : null,
      error: result.status === 'rejected' ? result.reason?.message || 'Google Places search failed' : null
    };
  });

  return {
    source: 'google-places-text-search',
    configured: true,
    places
  };
}


export async function searchGooglePlace({ query, city = 'Hanoi', type = 'destination' }) {
  const key = mapsKey();
  const q = String(query || '').trim();
  if (!q) throw new Error('Missing place search query');

  if (type === 'origin') {
    const cityText = city ? `, ${city}` : '';
    return textSearchFirst({
      key,
      query: `${q}${cityText}`,
      lat: Number(process.env.DEFAULT_LAT || 21.0285),
      lon: Number(process.env.DEFAULT_LON || 105.8542),
      radius: 30000,
      useBias: true
    });
  }

  // Destination search is intentionally Vietnam-wide, not limited to our saved list.
  return textSearchFirst({
    key,
    query: `${q}, Vietnam`,
    useBias: false
  });
}

async function textSearchFirst({ key, query, lat, lon, radius = 1800, useBias = true }) {
  const response = await fetch(GOOGLE_TEXT_SEARCH_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.location,places.rating,places.googleMapsUri,places.businessStatus'
    },
    body: JSON.stringify({
      textQuery: query,
      maxResultCount: 1,
      regionCode: 'VN',
      ...(useBias && Number.isFinite(lat) && Number.isFinite(lon) ? {
        locationBias: {
          circle: {
            center: { latitude: lat, longitude: lon },
            radius
          }
        }
      } : {}),
      languageCode: 'en'
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.error?.message || `Google Places failed with ${response.status}`;
    throw new Error(message);
  }

  const place = data.places?.[0];
  if (!place) return null;
  return simplifyPlace(place);
}

function simplifyPlace(place) {
  return {
    name: place.displayName?.text || 'Unnamed place',
    address: place.formattedAddress || '',
    rating: place.rating || null,
    mapsUrl: place.googleMapsUri || null,
    businessStatus: place.businessStatus || null,
    lat: place.location?.latitude || null,
    lon: place.location?.longitude || null
  };
}

function parseDurationSeconds(duration) {
  if (typeof duration === 'string' && duration.endsWith('s')) {
    return Number(duration.slice(0, -1)) || 0;
  }
  return Number(duration) || 0;
}
