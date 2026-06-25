# Mở Lối — Master Connected Backend

This is the single project to keep using. It includes:

- Final mobile UI
- Express backend
- AI provider hub: `mock`, `openrouter`, `gemini`
- Open-Meteo weather, no key required
- Google Routes API + Google Places API, key optional
- One configuration file: `.env`

## 1. Run it

```bash
npm install
cp .env.example .env
npm run dev
```

Open:

```txt
http://localhost:3000
```

Useful demo URLs:

```txt
http://localhost:3000?demo=home
http://localhost:3000?demo=explore
http://localhost:3000?demo=detail
http://localhost:3000?demo=voice
http://localhost:3000?demo=profile
```

## 2. The one place you edit: `.env`

### Start offline/free

```env
AI_PROVIDER=mock
```

### OpenRouter testing

```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-v1-your-key-here
OPENROUTER_MODEL=openrouter/free
OPENROUTER_FALLBACK_MODELS=
```

You can add real-model failover without changing code:

```env
OPENROUTER_FALLBACK_MODELS=model-one,model-two,model-three
```

This project will try `OPENROUTER_MODEL` first, then each model in `OPENROUTER_FALLBACK_MODELS`. It does **not** fall back to mock unless you set `AI_PROVIDER=mock` yourself.

### Gemini final/demo

```env
AI_PROVIDER=gemini
GEMINI_API_KEY=your-gemini-key-here
GEMINI_MODEL=gemini-2.5-flash
```

### Google Maps / Places

```env
GOOGLE_MAPS_API_KEY=your-google-maps-key-here
```

If the key is empty, the app still works with local route estimates. If the key is present, the app uses Google Routes + Places.

Enable these APIs in Google Cloud:

- Routes API
- Places API

Keep the key backend-only. Do not paste it into frontend JS.


## Linh response controls

Linh is intentionally limited so the reply fits inside the mobile UI. Edit these in `.env`:

```env
AI_MAX_TOKENS=220
LINH_MAX_WORDS=85
AI_TEMPERATURE=0.35
```

Where the logic lives:

- `src/ai/linhControls.js` — shared Linh prompt, token limit, word limit and final trimming.
- `src/ai/openrouterProvider.js` — sends `max_tokens` to OpenRouter.
- `src/ai/geminiProvider.js` — sends `maxOutputTokens` to Gemini.
- `src/services/contextBuilder.js` — builds the route/weather/places/profile context that Linh receives.

Linh is instructed to use only supplied Google Maps, Places, Weather, profile and curated accessibility context. It should not invent ramps, elevators, toilets, reviews, traffic or verified accessibility details.

## 3. API routes

### Check config without exposing keys

```txt
GET /api/config
GET /api/health
GET /api/debug/smoke
```

### Weather

```txt
GET /api/weather?lat=21.0285&lon=105.8542
```

### Google Maps context

```txt
GET /api/map-context?destinationId=hoan-kiem&profile=mobility,anxiety
```

Returns route, distance, estimated time, breakfast place, medical place, restroom/rest stop search.

### Linh AI

```txt
POST /api/linh
```

Body:

```json
{
  "prompt": "Build me a calm accessible route",
  "profile": ["mobility", "anxiety"],
  "destinationId": "hoan-kiem",
  "city": "Hanoi"
}
```

## 4. Test everything

Start the server first:

```bash
npm run dev
```

Then in another terminal:

```bash
npm run test:all
```

## 5. Where to plug more backend logic

- AI model routing: `src/ai/index.js`
- OpenRouter call: `src/ai/openrouterProvider.js`
- Gemini call: `src/ai/geminiProvider.js`
- Google Maps/Places: `src/services/googleMaps.js`
- Combined context sent to AI: `src/services/contextBuilder.js`
- Destination database: `src/data/destinations.js`
- Frontend backend calls: `public/app.js`

## 6. Safety reminder

Never commit `.env`. Never paste live keys into chat. If a key is exposed, revoke it and create a new one.

## Starting location selector

The Explore screen now includes a small **Starting from** selector.

Preset origins are handled in `public/app.js` inside the `ORIGINS` object. The frontend sends the selected origin to:

- `GET /api/map-context` as `lat`, `lon`, and `label`
- `POST /api/linh` as `location`

No extra backend key or Google Maps change is needed. Google Routes uses the selected origin and selected destination.


## V8 added
- Destination search now calls `/api/place-search` and can create a live Google Places destination.
- Start location can be selected by chip, browser location, or custom landmark/hotel search.
- Detail page now hydrates live Open-Meteo weather and Google Routes/Places into compact cards.
- `/api/map-context` accepts `destLat`, `destLon`, and `destLabel` for custom destinations.


## V9 search behaviour

The Explore search bar is live Google Places search for any destination in Vietnam. The saved list is only suggested routes. Press Enter or the search button to create a live destination and route from the selected starting point.

## V9.3 Linh route-plan mode

`POST /api/linh` now returns two layers:

- `reply`: short 2–3 bullet Linh message for the current chat bubble.
- `routePlan`: structured JSON for the future visual route screen.

Example response shape:

```json
{
  "reply": "• Use taxi + short walk...",
  "routePlan": {
    "summary": "Short Linh summary",
    "recommendedMode": "taxi_plus_short_walk",
    "confidence": "medium",
    "visibleBullets": ["..."],
    "steps": [
      {"type":"start","title":"Start from Old Quarter","detail":"...","source":"inference","verified":false}
    ],
    "support": {
      "breakfast": "Google place name",
      "toilet": "Google place name",
      "medical": "Google place name",
      "weather": "34°C · Hot",
      "accessibilityVerification": "Ramps and step-free entrances need checking."
    }
  }
}
```

Recommended `.env` values:

```env
AI_MAX_TOKENS=700
LINH_MAX_WORDS=85
AI_TEMPERATURE=0.35
```

The model gets enough budget to produce useful route-screen data, but the user-visible Linh message stays short.


## V9.4 strict Linh route prompt

This version makes Linh route replies demo-ready:

- English only, except Vietnamese place names.
- No greeting starts such as `Chào bạn`, `Hi`, `Hello`, or `Linh đây`.
- Visible route reply is forced toward 3 practical bullets: route/mode, weather/rest, accessibility/support verification.
- `routePlan` JSON is still generated for the future route-result screen.
- Backend post-processing now replaces weak/greeting-only bullets with safe route bullets from Google route, weather, and Places context.
