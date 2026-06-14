import axiosInstance from '@/lib/axios';
import type {
  CurrentWeatherResponse,
  ForecastResponse,
  SearchResult,
} from '@/types/weather.types';
import { FORECAST_DAYS } from '@/constants';

/**
 * Get current weather for a city.
 * Uses forecast endpoint (which also returns current data).
 */
export async function getCurrentWeather(city: string): Promise<CurrentWeatherResponse> {
  const response = await axiosInstance.get<CurrentWeatherResponse>('/forecast', {
    params: { q: city },
  });
  return response.data;
}

/**
 * Get weather forecast (includes current + hourly + daily + air quality).
 * Calls /api/weather/forecast → server proxies to WeatherAPI (key hidden).
 */
export async function getForecast(city: string, days: number = FORECAST_DAYS): Promise<ForecastResponse> {
  const response = await axiosInstance.get<ForecastResponse>('/forecast', {
    params: { q: city, days },
  });
  return response.data;
}

/**
 * Search for cities by query string.
 * Calls /api/weather/search → server proxies to WeatherAPI.
 */
export async function searchCities(query: string): Promise<SearchResult[]> {
  if (!query || query.trim().length < 2) return [];
  const response = await axiosInstance.get<SearchResult[]>('/search', {
    params: { q: query },
  });
  return response.data;
}

/**
 * Get weather by GPS coordinates.
 */
export async function getWeatherByCoords(lat: number, lon: number): Promise<ForecastResponse> {
  return getForecast(`${lat},${lon}`);
}

/**
 * Get historical weather for a specific date (YYYY-MM-DD).
 * Calls /api/weather/history → server proxies to WeatherAPI.
 */
export async function getHistoryWeather(city: string, date: string): Promise<ForecastResponse> {
  const response = await axiosInstance.get<ForecastResponse>('/history', {
    params: { q: city, dt: date },
  });
  return response.data;
}
