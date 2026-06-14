import type { WeatherConditionType, AQILevel } from '@/types/weather.types';

// ─── Weather Condition Codes → App Condition ──────────────────────────────────
// WeatherAPI condition codes: https://www.weatherapi.com/docs/weather_conditions.json

export const WEATHER_CONDITION_MAP: Record<number, WeatherConditionType> = {
  1000: 'sunny',   // Sunny / Clear
  1003: 'cloudy',  // Partly cloudy
  1006: 'cloudy',  // Cloudy
  1009: 'cloudy',  // Overcast
  1030: 'foggy',   // Mist
  1063: 'rainy',   // Patchy rain possible
  1066: 'snowy',   // Patchy snow possible
  1069: 'rainy',   // Patchy sleet possible
  1072: 'rainy',   // Patchy freezing drizzle possible
  1087: 'stormy',  // Thundery outbreaks possible
  1114: 'snowy',   // Blowing snow
  1117: 'snowy',   // Blizzard
  1135: 'foggy',   // Fog
  1147: 'foggy',   // Freezing fog
  1150: 'rainy',   // Patchy light drizzle
  1153: 'rainy',   // Light drizzle
  1168: 'rainy',   // Freezing drizzle
  1171: 'rainy',   // Heavy freezing drizzle
  1180: 'rainy',   // Patchy light rain
  1183: 'rainy',   // Light rain
  1186: 'rainy',   // Moderate rain at times
  1189: 'rainy',   // Moderate rain
  1192: 'rainy',   // Heavy rain at times
  1195: 'rainy',   // Heavy rain
  1198: 'rainy',   // Light freezing rain
  1201: 'rainy',   // Moderate or heavy freezing rain
  1204: 'rainy',   // Light sleet
  1207: 'rainy',   // Moderate or heavy sleet
  1210: 'snowy',   // Patchy light snow
  1213: 'snowy',   // Light snow
  1216: 'snowy',   // Patchy moderate snow
  1219: 'snowy',   // Moderate snow
  1222: 'snowy',   // Patchy heavy snow
  1225: 'snowy',   // Heavy snow
  1237: 'snowy',   // Ice pellets
  1240: 'rainy',   // Light rain shower
  1243: 'rainy',   // Moderate or heavy rain shower
  1246: 'rainy',   // Torrential rain shower
  1249: 'rainy',   // Light sleet showers
  1252: 'rainy',   // Moderate or heavy sleet showers
  1255: 'snowy',   // Light snow showers
  1258: 'snowy',   // Moderate or heavy snow showers
  1261: 'snowy',   // Light showers of ice pellets
  1264: 'snowy',   // Moderate or heavy showers of ice pellets
  1273: 'stormy',  // Patchy light rain with thunder
  1276: 'stormy',  // Moderate or heavy rain with thunder
  1279: 'stormy',  // Patchy light snow with thunder
  1282: 'stormy',  // Moderate or heavy snow with thunder
};

// ─── Background Gradients ─────────────────────────────────────────────────────

export const WEATHER_BACKGROUNDS: Record<WeatherConditionType, string> = {
  sunny: 'bg-weather-sunny',
  cloudy: 'bg-weather-cloudy',
  rainy: 'bg-weather-rainy',
  snowy: 'bg-weather-snowy',
  foggy: 'bg-weather-foggy',
  stormy: 'bg-weather-stormy',
  night: 'bg-weather-night',
  default: 'bg-weather-default',
};

export const WEATHER_BACKGROUNDS_SOLID: Record<WeatherConditionType, string> = {
  sunny: '#f59e0b',
  cloudy: '#64748b',
  rainy: '#1e3a8a',
  snowy: '#cbd5e1',
  foggy: '#6b7280',
  stormy: '#1f2937',
  night: '#1e1b4b',
  default: '#2563eb',
};

// ─── AQI ──────────────────────────────────────────────────────────────────────

export const AQI_LEVELS: Record<
  number,
  { level: AQILevel; label: string; color: string; bgColor: string }
> = {
  1: { level: 'good', label: 'Good', color: 'text-emerald-400', bgColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  2: { level: 'moderate', label: 'Moderate', color: 'text-yellow-400', bgColor: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
  3: { level: 'unhealthy-sensitive', label: 'Unhealthy for Sensitive', color: 'text-orange-400', bgColor: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
  4: { level: 'unhealthy', label: 'Unhealthy', color: 'text-red-400', bgColor: 'bg-red-500/20 text-red-300 border-red-500/30' },
  5: { level: 'very-unhealthy', label: 'Very Unhealthy', color: 'text-purple-400', bgColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  6: { level: 'hazardous', label: 'Hazardous', color: 'text-rose-400', bgColor: 'bg-rose-900/40 text-rose-300 border-rose-500/30' },
};

// ─── Default Cities ───────────────────────────────────────────────────────────

export const DEFAULT_CITIES = [
  'Ho Chi Minh City',
  'Hanoi',
  'Tokyo',
  'New York',
  'London',
  'Paris',
  'Singapore',
  'Sydney',
];

export const DEFAULT_CITY = 'Ho Chi Minh City';

// ─── API ──────────────────────────────────────────────────────────────────────

export const WEATHER_API_BASE_URL = 'https://api.weatherapi.com/v1';
export const FORECAST_DAYS = 7;
export const STALE_TIME = 5 * 60 * 1000; // 5 minutes
export const DEBOUNCE_DELAY = 350; // ms
