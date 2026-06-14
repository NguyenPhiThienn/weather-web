import axiosInstance from '@/lib/axios';
import type {
  CurrentWeatherResponse,
  ForecastResponse,
  SearchResult,
} from '@/types/weather.types';
import { FORECAST_DAYS } from '@/constants';

/**
 * Get current weather for a city
 */
export async function getCurrentWeather(city: string): Promise<CurrentWeatherResponse> {
  const response = await axiosInstance.get<CurrentWeatherResponse>('/current.json', {
    params: {
      q: city,
      aqi: 'yes',
    },
  });
  return response.data;
}

/**
 * Get weather forecast (includes current + hourly + daily + air quality)
 */
export async function getForecast(city: string, days: number = FORECAST_DAYS): Promise<ForecastResponse> {
  const response = await axiosInstance.get<ForecastResponse>('/forecast.json', {
    params: {
      q: city,
      days,
      aqi: 'yes',
      alerts: 'no',
    },
  });
  return response.data;
}

/**
 * Search for cities by query string
 */
export async function searchCities(query: string): Promise<SearchResult[]> {
  if (!query || query.trim().length < 2) return [];
  const response = await axiosInstance.get<SearchResult[]>('/search.json', {
    params: { q: query },
  });
  return response.data;
}

/**
 * Get weather by GPS coordinates
 */
export async function getWeatherByCoords(lat: number, lon: number): Promise<ForecastResponse> {
  return getForecast(`${lat},${lon}`);
}

/**
 * Get historical weather for a specific date (YYYY-MM-DD)
 * WeatherAPI /history.json returns same shape as /forecast.json
 */
export async function getHistoryWeather(city: string, date: string): Promise<ForecastResponse> {
  const response = await axiosInstance.get<ForecastResponse>('/history.json', {
    params: {
      q: city,
      dt: date,
      aqi: 'no',
      alerts: 'no',
    },
  });
  return response.data;
}

