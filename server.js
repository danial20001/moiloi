import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildLinhContext, buildMapsContext } from './src/services/contextBuilder.js';
import { generateWithProvider, getAiRuntimeConfig } from './src/ai/index.js';
import { getWeather } from './src/services/weather.js';
import { DESTINATIONS } from './src/data/destinations.js';
import { hasGoogleMapsKey, searchGooglePlace } from './src/services/googleMaps.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/config', (req, res) => {
  const ai = getAiRuntimeConfig();
  res.json({
    ok: true,
    app: 'Mở Lối',
    ai,
    maps: {
      provider: hasGoogleMapsKey() ? 'google' : 'local-estimate',
      googleConfigured: hasGoogleMapsKey()
    },
    weather: {
      provider: 'open-meteo',
      keyRequired: false
    },
    defaultLocation: {
      city: process.env.DEFAULT_CITY || 'Hanoi',
      lat: Number(process.env.DEFAULT_LAT || 21.0285),
      lon: Number(process.env.DEFAULT_LON || 105.8542)
    },
    time: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  const ai = getAiRuntimeConfig();
  res.json({
    ok: true,
    app: 'Mở Lối',
    aiProvider: ai.provider,
    aiModel: ai.model,
    aiConfigured: ai.configured,
    googleMapsConfigured: hasGoogleMapsKey(),
    time: new Date().toISOString()
  });
});

app.get('/api/destinations', (req, res) => {
  res.json({ ok: true, destinations: DESTINATIONS });
});

app.get('/api/weather', async (req, res, next) => {
  try {
    const lat = Number(req.query.lat || process.env.DEFAULT_LAT || 21.0285);
    const lon = Number(req.query.lon || process.env.DEFAULT_LON || 105.8542);
    const weather = await getWeather({ lat, lon });
    res.json({ ok: true, weather });
  } catch (err) {
    next(err);
  }
});

app.get('/api/place-search', async (req, res, next) => {
  try {
    const query = String(req.query.query || '').trim();
    const city = String(req.query.city || process.env.DEFAULT_CITY || 'Hanoi');
    const type = String(req.query.type || 'destination');
    if (!query) return res.status(400).json({ ok: false, error: 'Missing query' });
    if (!hasGoogleMapsKey()) return res.status(400).json({ ok: false, error: 'GOOGLE_MAPS_API_KEY is empty. Add a key to .env first.' });
    const place = await searchGooglePlace({ query, city, type });
    res.json({ ok: true, place, source: 'google-places-text-search' });
  } catch (err) {
    next(err);
  }
});

app.get('/api/map-context', async (req, res, next) => {
  try {
    const destinationId = String(req.query.destinationId || 'hoan-kiem');
    const city = String(req.query.city || process.env.DEFAULT_CITY || 'Hanoi');
    const profile = String(req.query.profile || '')
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean);

    const from = {
      lat: Number(req.query.lat || process.env.DEFAULT_LAT || 21.0285),
      lon: Number(req.query.lon || process.env.DEFAULT_LON || 105.8542),
      label: req.query.label || city
    };

    const destLat = Number(req.query.destLat);
    const destLon = Number(req.query.destLon);
    const customDestination = Number.isFinite(destLat) && Number.isFinite(destLon)
      ? {
          id: destinationId,
          name: req.query.destLabel || destinationId,
          city,
          lat: destLat,
          lon: destLon
        }
      : null;

    const maps = await buildMapsContext({ from, destinationId, destination: customDestination, profile, city });
    res.json({ ok: true, maps });
  } catch (err) {
    next(err);
  }
});

app.post('/api/linh', async (req, res, next) => {
  try {
    const {
      prompt = '',
      profile = [],
      city = process.env.DEFAULT_CITY || 'Hanoi',
      destinationId = 'hoan-kiem',
      destination,
      location
    } = req.body || {};

    if (!String(prompt).trim()) {
      return res.status(400).json({ ok: false, error: 'Missing prompt' });
    }

    const context = await buildLinhContext({ prompt, profile, city, destinationId, destination, location });
    const reply = await generateWithProvider({ prompt, context });
    const ai = getAiRuntimeConfig();

    res.json({
      ok: true,
      provider: ai.provider,
      model: ai.model,
      reply,
      context
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/translate', async (req, res, next) => {
  try {
    const { text = '', targetLanguage = 'Vietnamese', profile = [] } = req.body || {};
    if (!String(text).trim()) return res.status(400).json({ ok: false, error: 'Missing text' });

    const prompt = `Translate this into ${targetLanguage}. Include simple pronunciation and a polite version: ${text}`;
    const context = await buildLinhContext({ prompt, profile, city: 'Hanoi', destinationId: 'hoan-kiem' });
    const reply = await generateWithProvider({ prompt, context });
    const ai = getAiRuntimeConfig();

    res.json({ ok: true, provider: ai.provider, model: ai.model, reply });
  } catch (err) {
    next(err);
  }
});

app.get('/api/debug/smoke', async (req, res, next) => {
  try {
    const destinationId = String(req.query.destinationId || 'hoan-kiem');
    const profile = ['mobility', 'anxiety'];
    const [weather, maps] = await Promise.all([
      getWeather({ lat: Number(process.env.DEFAULT_LAT || 21.0285), lon: Number(process.env.DEFAULT_LON || 105.8542) }),
      buildMapsContext({
        from: { lat: Number(process.env.DEFAULT_LAT || 21.0285), lon: Number(process.env.DEFAULT_LON || 105.8542), label: 'Demo start' },
        destinationId,
        profile,
        city: process.env.DEFAULT_CITY || 'Hanoi'
      })
    ]);
    res.json({ ok: true, config: getAiRuntimeConfig(), googleMapsConfigured: hasGoogleMapsKey(), weather, maps });
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error('[server-error]', err);
  res.status(err.status || 500).json({
    ok: false,
    error: err.message || 'Server error'
  });
});

app.listen(PORT, () => {
  const ai = getAiRuntimeConfig();
  console.log(`Mở Lối running at http://localhost:${PORT}`);
  console.log(`AI_PROVIDER=${ai.provider}`);
  console.log(`AI_MODEL=${ai.model}`);
  console.log(`AI_CONFIGURED=${ai.configured}`);
  console.log(`GOOGLE_MAPS_CONFIGURED=${hasGoogleMapsKey()}`);
});
