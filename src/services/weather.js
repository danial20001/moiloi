const WEATHER_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  95: 'Thunderstorm'
};

export async function getWeather({ lat, lon }) {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.set('latitude', lat);
  url.searchParams.set('longitude', lon);
  url.searchParams.set('current', 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m');
  url.searchParams.set('hourly', 'temperature_2m,precipitation_probability,uv_index');
  url.searchParams.set('forecast_days', '1');
  url.searchParams.set('timezone', 'auto');

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Weather API failed: ${response.status}`);
  const data = await response.json();
  const current = data.current || {};

  return {
    source: 'Open-Meteo',
    temperatureC: round(current.temperature_2m),
    feelsLikeC: round(current.apparent_temperature),
    humidityPercent: current.relative_humidity_2m ?? null,
    windKmh: round(current.wind_speed_10m),
    condition: WEATHER_CODES[current.weather_code] || 'Unknown',
    safetyNote: buildWeatherSafetyNote(current),
    rawCurrent: current
  };
}

function round(value) {
  return typeof value === 'number' ? Math.round(value * 10) / 10 : null;
}

function buildWeatherSafetyNote(current) {
  const temp = current.apparent_temperature ?? current.temperature_2m;
  if (typeof temp === 'number' && temp >= 33) {
    return 'High heat: prefer shade, water breaks, short walking segments and indoor backup stops.';
  }
  if ([61, 63, 65, 80, 81, 82, 95].includes(current.weather_code)) {
    return 'Rain risk: prioritise covered paths, non-slip surfaces and nearby taxis.';
  }
  return 'Weather looks manageable; still include rest points and water breaks.';
}
