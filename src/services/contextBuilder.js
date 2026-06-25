import { DESTINATIONS } from '../data/destinations.js';
import { getWeather } from './weather.js';
import { estimateRoute } from './routing.js';
import { getGoogleRoute, getGooglePlacesContext, hasGoogleMapsKey } from './googleMaps.js';
import { getLinhMaxWords } from '../ai/linhControls.js';

export async function buildLinhContext({ prompt, profile = [], city = 'Hanoi', destinationId = 'hoan-kiem', destination: customDestination, location }) {
  const destination = normaliseDestination(customDestination) || DESTINATIONS[destinationId] || DESTINATIONS['hoan-kiem'];
  const userLocation = normaliseLocation(location) || defaultLocation(city);

  const [weather, maps] = await Promise.all([
    safeWeather(destination),
    buildMapsContext({ from: userLocation, destination, profile, city })
  ]);

  return {
    app: 'Mở Lối',
    guide: 'Linh',
    city,
    userProfile: profile,
    userPrompt: prompt,
    userLocation,
    destination,
    weather,
    route: maps.route,
    places: maps.places,
    maps,
    outputRules: [
      `Visible Linh summary under ${getLinhMaxWords()} words.`,
      'For route-building requests, return structured route data internally and a short visible English summary.',
      'Never start with greetings such as Chào bạn, Hi, Hello, or Linh đây.',
      'Visible route reply must include route/mode, weather/rest, and accessibility verification.',
      'Use only route, weather, places, profile and destination context supplied here.',
      'Do not invent ramps, elevators, toilets, clinics, reviews, traffic, or verified accessibility details.',
      'If physical accessibility is not verified, say it needs verification.',
      'Keep warm Linh voice, but make it demo-ready and box-friendly.',
      'Route-plan JSON should include summary, recommendedMode, steps, support, and verification notes.'
    ]
  };
}

export async function buildMapsContext({ from, destinationId = 'hoan-kiem', destination, profile = [], city = 'Hanoi' }) {
  const resolvedDestination = destination || DESTINATIONS[destinationId] || DESTINATIONS['hoan-kiem'];
  const userLocation = normaliseLocation(from) || defaultLocation(city);
  const googleEnabled = hasGoogleMapsKey();

  if (!googleEnabled) {
    return {
      source: 'local-estimate',
      googleEnabled: false,
      route: estimateRoute({ from: userLocation, to: resolvedDestination, profile }),
      places: {
        source: 'not-configured',
        configured: false,
        places: {}
      },
      status: 'GOOGLE_MAPS_API_KEY is empty. Add a key to .env to enable live Google Routes/Places.'
    };
  }

  const [routeResult, placesResult] = await Promise.allSettled([
    getGoogleRoute({ from: userLocation, to: resolvedDestination, profile }),
    getGooglePlacesContext({ destination: resolvedDestination, city })
  ]);

  const route = routeResult.status === 'fulfilled'
    ? routeResult.value
    : {
        ...estimateRoute({ from: userLocation, to: resolvedDestination, profile }),
        source: 'local-estimate-after-google-error',
        googleError: routeResult.reason?.message || 'Google Routes failed'
      };

  const places = placesResult.status === 'fulfilled'
    ? placesResult.value
    : {
        source: 'google-places-error',
        configured: true,
        places: {},
        error: placesResult.reason?.message || 'Google Places failed'
      };

  return {
    source: 'google-maps',
    googleEnabled: true,
    route,
    places,
    status: route.source === 'google-routes' ? 'Google Maps connected.' : 'Google key present, but route used fallback. Check server console.'
  };
}

async function safeWeather(destination) {
  try {
    return await getWeather({ lat: destination.lat, lon: destination.lon });
  } catch (error) {
    return {
      source: 'fallback',
      temperatureC: 34,
      feelsLikeC: 37,
      condition: 'Hot',
      safetyNote: 'Weather API unavailable; use demo heat-safety defaults.'
    };
  }
}

function defaultLocation(city) {
  return {
    lat: Number(process.env.DEFAULT_LAT || 21.0285),
    lon: Number(process.env.DEFAULT_LON || 105.8542),
    label: city || process.env.DEFAULT_CITY || 'Hanoi'
  };
}

function normaliseLocation(location) {
  if (!location || typeof location !== 'object') return null;
  const lat = Number(location.lat);
  const lon = Number(location.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return { lat, lon, label: location.label || 'Current location' };
}


function normaliseDestination(destination) {
  if (!destination || typeof destination !== 'object') return null;
  const lat = Number(destination.lat);
  const lon = Number(destination.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return {
    id: destination.id || 'custom-destination',
    name: destination.name || destination.title || destination.label || 'Custom destination',
    city: destination.city || 'Hanoi',
    lat,
    lon,
    accessibilityScore: destination.accessibilityScore || '--',
    effort: destination.effort || 'Live place',
    bestTime: destination.bestTime || 'Use live weather and route context',
    walking: destination.walking || 'Route calculated live',
    timeNeeded: destination.timeNeeded || 'Calculated live',
    stepNotes: destination.stepNotes || 'Physical accessibility requires verification',
    accessibility: destination.accessibility || ['Live Google place selected', 'Route and nearby support checked dynamically']
  };
}
