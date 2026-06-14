import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TemperatureUnit, WeatherStore } from '@/types/weather.types';
import { DEFAULT_CITY } from '@/constants';

const useWeatherStore = create<WeatherStore>()(
  persist(
    (set) => ({
      city: DEFAULT_CITY,
      unit: 'C' as TemperatureUnit,
      setCity: (city: string) => set({ city }),
      setUnit: (unit: TemperatureUnit) => set({ unit }),
    }),
    {
      name: 'weatherhub-store',
    }
  )
);

export default useWeatherStore;
