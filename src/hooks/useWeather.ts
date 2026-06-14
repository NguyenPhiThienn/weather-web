import { useQuery } from '@tanstack/react-query';
import { getForecast, searchCities, getHistoryWeather } from '@/services/weather.service';
import { STALE_TIME } from '@/constants';
import type { ForecastResponse, SearchResult } from '@/types/weather.types';

/**
 * Primary hook: fetches forecast (7-day, hourly, air quality, current)
 */
export function useWeather(city: string) {
  return useQuery<ForecastResponse, Error>({
    queryKey: ['weather', 'forecast', city],
    queryFn: () => getForecast(city),
    staleTime: STALE_TIME,
    enabled: !!city && city.trim().length > 0,
    retry: 2,
  });
}

/**
 * Search hook: debounced city search
 */
export function useSearchCities(query: string) {
  return useQuery<SearchResult[], Error>({
    queryKey: ['weather', 'search', query],
    queryFn: () => searchCities(query),
    staleTime: 30_000,
    enabled: !!query && query.trim().length >= 2,
    retry: 1,
  });
}

/**
 * History hook: fetches yesterday's weather data
 */
export function useYesterdayWeather(city: string) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const dateStr = yesterday.toISOString().split('T')[0]; // YYYY-MM-DD

  return useQuery<ForecastResponse, Error>({
    queryKey: ['weather', 'history', city, dateStr],
    queryFn: () => getHistoryWeather(city, dateStr),
    staleTime: 60 * 60 * 1000, // 1 hour — historical data never changes
    enabled: !!city && city.trim().length > 0,
    retry: 1,
  });
}

