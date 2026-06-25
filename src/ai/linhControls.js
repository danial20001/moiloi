const DEFAULT_MAX_TOKENS = 700;
const DEFAULT_MAX_WORDS = 85;
const DEFAULT_TEMPERATURE = 0.35;
const GREETING_RE = /^(?:[•\-\s]*)?(?:chào bạn[,!\s]*|hi[,!\s]*|hello[,!\s]*|hey[,!\s]*|linh đây[,!\s]*)+/i;
const VIETNAMESE_GREETING_RE = /chào bạn|linh đây/i;

function stripOpeningGreeting(text) {
  let cleaned = String(text || '').trim();
  for (let i = 0; i < 3; i += 1) {
    const next = cleaned.replace(GREETING_RE, '').trim();
    if (next === cleaned) break;
    cleaned = next;
  }
  return cleaned.replace(/^[:!,.\-–—\s]+/, '').trim();
}

function isGreetingOnlyOrWeak(text) {
  const value = String(text || '').trim();
  if (!value) return true;
  const noGreeting = stripOpeningGreeting(value);
  if (!noGreeting) return true;
  if (VIETNAMESE_GREETING_RE.test(value) && noGreeting.split(/\s+/).length < 8) return true;
  return false;
}

function numberFromEnv(name, fallback, { min = 1, max = 4096 } = {}) {
  const raw = process.env[name];
  const value = Number(raw);
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function getLinhMaxTokens() {
  return numberFromEnv('AI_MAX_TOKENS', DEFAULT_MAX_TOKENS, { min: 120, max: 1800 });
}

export function getLinhMaxWords() {
  return numberFromEnv('LINH_MAX_WORDS', DEFAULT_MAX_WORDS, { min: 35, max: 180 });
}

export function getLinhTemperature() {
  return numberFromEnv('AI_TEMPERATURE', DEFAULT_TEMPERATURE, { min: 0, max: 1 });
}

export function linhSystemPrompt({ structured = false } = {}) {
  const maxWords = getLinhMaxWords();

  if (structured) {
    return `You are Linh, the calm AI guide in Mở Lối, an accessible Vietnamese culture app.

Use only the provided app context: user profile, selected origin, destination, Google route, nearby places, weather, and curated accessibility notes.

Return ONLY valid JSON. Do not use markdown fences. Do not add explanation outside JSON.

Required JSON schema:
{
  "summary": "A user-visible English Linh summary under ${maxWords} words. Do not start with a greeting.",
  "recommendedMode": "walk | taxi_plus_short_walk | check_local_transport | unknown",
  "confidence": "high | medium | low",
  "visibleBullets": [
    "Route/mode bullet with distance or time when supplied",
    "Weather/heat/rest/shade bullet",
    "Support/accessibility verification bullet"
  ],
  "steps": [
    {
      "type": "start | walk | taxi | rest | food | toilet | medical | destination | verify",
      "title": "Short route step title",
      "detail": "Short practical detail",
      "source": "google_route | google_places | weather | curated | inference",
      "verified": true
    }
  ],
  "support": {
    "breakfast": "Google breakfast/place name if supplied, otherwise empty string",
    "toilet": "Google toilet/rest stop name if supplied, otherwise empty string",
    "medical": "Google medical place name if supplied, otherwise empty string",
    "weather": "Current weather/heat note if supplied, otherwise empty string",
    "accessibilityVerification": "What still needs checking physically"
  }
}

Rules:
- Output English only, except Vietnamese place names.
- Never start summary or visibleBullets with a greeting. Do not use "Chào bạn", "Hi", "Hello", or "Linh đây".
- visibleBullets must contain exactly 3 practical bullets: route/mode, weather/rest, accessibility/support.
- Every visibleBullets array must mention route distance/time OR route mode when available.
- Every route reply must mention physical accessibility verification unless curated notes clearly verify it.
- Use 3 to 6 route steps.
- Use live Google route/place data only when it exists in the JSON context.
- Do not invent ramps, elevators, toilets, clinics, reviews, traffic, bus accessibility, or verified accessibility details.
- If physical accessibility is not verified, say it needs verification.
- If walking is long, heat is high, or the user has mobility/anxiety/low-stamina needs, prefer taxi_plus_short_walk.
- Be practical, warm, and safety-aware.
- If you cannot produce the exact JSON, still return the JSON object with safe fallback route bullets.`;
  }

  return `You are Linh, the calm AI guide in Mở Lối, an accessible Vietnamese culture app.

Use only the provided app context: user profile, selected origin, destination, Google route, nearby places, weather, and curated accessibility notes.

Reply rules:
- Reply in English only, except Vietnamese place names.
- Never start with a greeting. Do not use "Chào bạn", "Hi", "Hello", or "Linh đây".
- Keep the answer under ${maxWords} words.
- Use 2–3 short bullets only.
- First bullet: route/mode/time. Second bullet: weather/rest/shade. Third bullet: support/accessibility verification.
- No markdown tables.
- No long introduction.
- Be practical, warm, and safety-aware.
- Prioritise accessibility, shade, rest breaks, nearby support, and clear next steps.
- Do not invent ramps, elevators, toilets, clinics, reviews, traffic, or verified accessibility details.
- If physical accessibility is not verified, explicitly say it needs verification.
- Mention live Google/Weather context only when it exists in the supplied JSON.`;
}

export function enforceLinhReplyLimit(text) {
  const maxWords = getLinhMaxWords();
  const cleaned = stripOpeningGreeting(String(text || '')
    .replace(/\n{3,}/g, '\n\n'))
    .trim();

  if (!cleaned) return '';

  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return cleaned;

  return `${words.slice(0, maxWords).join(' ')}…`;
}

export function routePlanToReply(routePlan) {
  const bullets = Array.isArray(routePlan?.visibleBullets)
    ? routePlan.visibleBullets
        .map((item) => stripOpeningGreeting(item))
        .filter((item) => !isGreetingOnlyOrWeak(item))
        .slice(0, 3)
    : [];

  if (bullets.length) {
    return enforceLinhReplyLimit(bullets.map((item) => item.startsWith('•') ? item : `• ${item}`).join('\n'));
  }

  const summary = stripOpeningGreeting(routePlan?.summary || '');
  return enforceLinhReplyLimit(summary || '• I built a route plan, but the summary needs checking.');
}

export function parseRoutePlanFromText(text, context) {
  try {
    const raw = extractJson(String(text || ''));
    const parsed = JSON.parse(raw);
    return normaliseRoutePlan(parsed, context);
  } catch (error) {
    return createFallbackRoutePlan(context, `AI returned non-JSON route plan, so a safe fallback was generated: ${error.message}`);
  }
}

function extractJson(text) {
  const cleaned = text
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim();

  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) throw new Error('No JSON object found');
  return cleaned.slice(start, end + 1);
}

export function normaliseRoutePlan(plan, context = {}) {
  const fallback = createFallbackRoutePlan(context);
  const safePlan = plan && typeof plan === 'object' ? plan : {};
  const support = safePlan.support && typeof safePlan.support === 'object' ? safePlan.support : {};

  const normalised = {
    summary: enforceLinhReplyLimit(stripOpeningGreeting(safePlan.summary || fallback.summary) || fallback.summary),
    recommendedMode: normaliseEnum(safePlan.recommendedMode, ['walk', 'taxi_plus_short_walk', 'check_local_transport', 'unknown'], fallback.recommendedMode),
    confidence: normaliseEnum(safePlan.confidence, ['high', 'medium', 'low'], fallback.confidence),
    visibleBullets: strengthenVisibleBullets(normaliseBullets(safePlan.visibleBullets), fallback.visibleBullets),
    steps: normaliseSteps(safePlan.steps || fallback.steps),
    support: {
      breakfast: stringOrEmpty(support.breakfast || fallback.support.breakfast),
      toilet: stringOrEmpty(support.toilet || fallback.support.toilet),
      medical: stringOrEmpty(support.medical || fallback.support.medical),
      weather: stringOrEmpty(support.weather || fallback.support.weather),
      accessibilityVerification: stringOrEmpty(support.accessibilityVerification || fallback.support.accessibilityVerification)
    }
  };

  return normalised;
}

export function createFallbackRoutePlan(context = {}, note = '') {
  const destination = context.destination || {};
  const origin = context.userLocation || {};
  const route = context.route || {};
  const weather = context.weather || {};
  const places = context.places?.places || context.maps?.places?.places || {};
  const profile = Array.isArray(context.userProfile) ? context.userProfile : [];

  const breakfast = places.breakfast?.place?.name || '';
  const toilet = places.restroom?.place?.name || '';
  const medical = places.medical?.place?.name || '';
  const distance = route.localizedDistance || (Number.isFinite(route.distanceKm) ? `${route.distanceKm} km` : 'route distance pending');
  const minutes = route.estimatedMinutes ? `${route.estimatedMinutes} min` : 'time pending';
  const temp = Number.isFinite(Number(weather.temperatureC)) ? `${weather.temperatureC}°C` : '';
  const needsPacing = profile.some((item) => ['mobility', 'elderly', 'anxiety', 'diabetes'].includes(item));
  const longWalk = Number(route.distanceKm) >= 1.2;
  const hot = Number(weather.temperatureC) >= 32;
  const recommendedMode = needsPacing || longWalk || hot ? 'taxi_plus_short_walk' : 'walk';

  const steps = [
    {
      type: 'start',
      title: `Start from ${origin.label || 'your selected start point'}`,
      detail: 'Confirm the pavement and crossing conditions before leaving.',
      source: 'inference',
      verified: false
    },
    {
      type: recommendedMode === 'taxi_plus_short_walk' ? 'taxi' : 'walk',
      title: recommendedMode === 'taxi_plus_short_walk' ? 'Use taxi + short walk' : 'Use walking route',
      detail: `Google route context: ${distance}, about ${minutes}.`,
      source: route.source === 'google-routes' ? 'google_route' : 'inference',
      verified: route.source === 'google-routes'
    }
  ];

  if (breakfast) {
    steps.push({ type: 'food', title: 'Breakfast / rest option', detail: breakfast, source: 'google_places', verified: true });
  }
  if (toilet) {
    steps.push({ type: 'toilet', title: 'Restroom / rest stop nearby', detail: toilet, source: 'google_places', verified: true });
  }

  steps.push({
    type: 'destination',
    title: `Arrive at ${destination.name || 'destination'}`,
    detail: destination.stepNotes || 'Physical accessibility still needs verification at the entrance.',
    source: destination.id?.startsWith?.('custom') ? 'inference' : 'curated',
    verified: !String(destination.stepNotes || '').toLowerCase().includes('verification')
  });

  const summary = `${recommendedMode === 'taxi_plus_short_walk' ? 'Best option: use a short taxi, then a calmer final walk.' : 'Best option: use the walking route slowly.'} ${distance} · ${minutes}${temp ? ` · ${temp}` : ''}. Physical accessibility needs verification if not confirmed by the place.`;

  return {
    summary: enforceLinhReplyLimit(summary),
    recommendedMode,
    confidence: route.source === 'google-routes' ? 'medium' : 'low',
    visibleBullets: [
      `${recommendedMode === 'taxi_plus_short_walk' ? 'Use taxi + short walk' : 'Walk slowly'}: ${distance}, about ${minutes}.`,
      temp ? `Weather: ${temp}. Prioritise shade and rest breaks.` : 'Prioritise shade and rest breaks.',
      `${medical ? `Medical nearby: ${medical}. ` : ''}Physical accessibility needs verification.`
    ],
    steps: steps.slice(0, 6),
    support: {
      breakfast,
      toilet,
      medical,
      weather: temp ? `${temp}${weather.condition ? ` · ${weather.condition}` : ''}` : '',
      accessibilityVerification: note || 'Ramps, step-free entrances and toilet accessibility need physical verification unless curated data confirms them.'
    }
  };
}

function normaliseEnum(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

function normaliseBullets(items) {
  if (!items) return [];
  const arr = Array.isArray(items) ? items : [String(items || '')];
  return arr
    .map((item) => stripOpeningGreeting(String(item || '').replace(/^[-•]\s*/, '').trim()))
    .filter((item) => item && !isGreetingOnlyOrWeak(item))
    .slice(0, 3)
    .map((item) => enforceWordLimit(item, 26));
}

function strengthenVisibleBullets(candidateBullets, fallbackBullets) {
  const safeFallback = normaliseBullets(fallbackBullets);
  const bullets = Array.isArray(candidateBullets) ? [...candidateBullets] : [];
  const joined = bullets.join(' ').toLowerCase();
  const hasRoute = /route|walk|taxi|distance|time|minute|min|km/.test(joined);
  const hasWeather = /weather|heat|hot|shade|rest|break|°c|temperature/.test(joined);
  const hasAccess = /access|verify|verification|toilet|medical|support|ramp|step/.test(joined);

  if (bullets.length < 2 || !hasRoute || !hasWeather || !hasAccess) {
    return safeFallback;
  }

  while (bullets.length < 3 && safeFallback.length > bullets.length) {
    bullets.push(safeFallback[bullets.length]);
  }

  return bullets.slice(0, 3);
}

function normaliseSteps(items) {
  const arr = Array.isArray(items) ? items : [];
  return arr
    .map((step) => {
      if (!step || typeof step !== 'object') return null;
      return {
        type: normaliseEnum(step.type, ['start', 'walk', 'taxi', 'rest', 'food', 'toilet', 'medical', 'destination', 'verify'], 'verify'),
        title: enforceWordLimit(step.title || 'Route step', 10),
        detail: enforceWordLimit(step.detail || 'Check this step before travelling.', 26),
        source: normaliseEnum(step.source, ['google_route', 'google_places', 'weather', 'curated', 'inference'], 'inference'),
        verified: Boolean(step.verified)
      };
    })
    .filter(Boolean)
    .slice(0, 6);
}

function enforceWordLimit(text, maxWords) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(' ');
  return `${words.slice(0, maxWords).join(' ')}…`;
}

function stringOrEmpty(value) {
  return String(value || '').trim();
}
