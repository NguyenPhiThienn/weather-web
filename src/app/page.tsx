'use client';

import { useMemo, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, RefreshCw } from 'lucide-react';

import { useWeather, useHistoryWeather } from '@/hooks/useWeather';
import useWeatherStore from '@/store/weather.store';
import { getWeatherCondition } from '@/lib/utils';
import { WEATHER_BACKGROUNDS } from '@/constants';

import SearchBar from '@/components/shared/SearchBar';
import UnitToggle from '@/components/shared/UnitToggle';
import ErrorState from '@/components/shared/ErrorState';
import LoadingSkeleton, {
  CurrentWeatherSkeleton,
  StatsSkeleton,
  HourlyForecastSkeleton,
  WeeklyForecastSkeleton,
  AirQualitySkeleton,
} from '@/components/shared/LoadingSkeleton';

import CurrentWeather from '@/components/weather/CurrentWeather';
import WeatherStats from '@/components/weather/WeatherStats';
import HourlyForecast from '@/components/weather/HourlyForecast';
import WeeklyForecast from '@/components/weather/WeeklyForecast';
import AirQuality from '@/components/weather/AirQuality';

// ─── Animated background particles ───────────────────────────────────────────
function BackgroundParticles({ condition }: { condition: string }) {
  if (condition === 'rainy' || condition === 'stormy') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-px rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 20}%`,
              height: `${40 + Math.random() * 60}px`,
              background: 'rgba(147, 197, 253, 0.6)',
              animation: `drift ${1.5 + Math.random() * 1.5}s linear ${Math.random() * 2}s infinite`,
              transform: 'rotate(15deg)',
            }}
          />
        ))}
      </div>
    );
  }

  if (condition === 'night') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              opacity: 0.3 + Math.random() * 0.5,
              animation: `pulse-glow ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 3}s infinite`,
            }}
          />
        ))}
      </div>
    );
  }

  if (condition === 'sunny') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-16 right-16 w-64 h-64 rounded-full opacity-20 glow-pulse"
          style={{ background: 'radial-gradient(circle, rgba(255,255,200,0.8), transparent 70%)' }}
        />
        <div
          className="absolute top-8 right-8 w-32 h-32 rounded-full opacity-30 glow-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(255,220,100,0.9), transparent 70%)',
            animationDelay: '1s',
          }}
        />
      </div>
    );
  }

  return null;
}

// ─── Error type detector ──────────────────────────────────────────────────────
function getErrorType(error: Error): 'notfound' | 'network' | 'apikey' {
  const msg = error.message?.toLowerCase() ?? '';
  if (msg.includes('401') || msg.includes('403') || msg.includes('api key')) return 'apikey';
  if (msg.includes('400') || msg.includes('not found') || msg.includes('no location')) return 'notfound';
  return 'network';
}

// ─── Main Page Component ──────────────────────────────────────────────────────
export default function WeatherPage() {
  const { city, unit } = useWeatherStore();
  const { data, isLoading, isError, error, refetch } = useWeather(city);

  // ── Shared day selection state (lifted from CurrentWeather) ──────────────
  // -7 to -1 = history days, 0 = today, 1 = tomorrow, ...
  const [dayIndex, setDayIndex] = useState(0);

  // Fetch history data if dayIndex is negative
  const { data: historyData, isLoading: historyLoading } = useHistoryWeather(city, dayIndex < 0 ? dayIndex : 0);

  // Reset to today whenever the city changes
  const handleDayChange = useCallback((index: number) => {
    setDayIndex(index);
  }, []);

  // Reset day to today on city change
  const prevCityRef = useMemo(() => ({ value: city }), []);
  if (prevCityRef.value !== city) {
    prevCityRef.value = city;
    if (dayIndex !== 0) setDayIndex(0);
  }

  // Resolve the selected ForecastDay object
  const selectedDay = useMemo(() => {
    if (!data) return undefined;
    if (dayIndex < 0) return historyData?.forecast?.forecastday?.[0];
    return data.forecast.forecastday[dayIndex];
  }, [data, dayIndex, historyData]);

  const isToday = dayIndex === 0;
  const isHistory = dayIndex < 0;

  const selectedAirQuality = useMemo(() => {
    if (!data) return undefined;
    if (isToday) return data.current.air_quality;
    return selectedDay?.day?.air_quality;
  }, [isToday, data, selectedDay]);

  // Background condition always follows live "today" condition
  const condition = useMemo(() => {
    if (!data) return 'default';
    return getWeatherCondition(data.current.condition.code, data.current.is_day);
  }, [data]);

  const bgGradient = WEATHER_BACKGROUNDS[condition] ?? WEATHER_BACKGROUNDS.default;

  const handleRetry = useCallback(() => {
    refetch();
  }, [refetch]);

  // Hourly data: show the selected day's hours
  // For history: show all 24h of that day
  // For today/future: show hours from now onwards (or full day if future)
  const hourlyData = useMemo(() => {
    if (!data) return [];

    if (isHistory) {
      return historyData?.forecast?.forecastday?.[0]?.hour ?? [];
    }

    if (isToday) {
      const now = new Date();
      const todayHours = data.forecast.forecastday[0]?.hour ?? [];
      const tomorrowHours = data.forecast.forecastday[1]?.hour ?? [];
      const all = [...todayHours, ...tomorrowHours];
      const upcoming = all.filter((h) => new Date(h.time) >= now);
      return upcoming.length > 0 ? upcoming.slice(0, 24) : todayHours;
    }

    // Future day: all 24 hours of that day
    return data.forecast.forecastday[dayIndex]?.hour ?? [];
  }, [data, dayIndex, isToday, isHistory, historyData]);

  return (
    <main
      id="main-content"
      className="relative min-h-dvh overflow-x-hidden transition-all duration-1000"
    >
      {/* ── Dynamic Background ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={condition}
          className={`fixed inset-0 ${bgGradient}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          aria-hidden="true"
        />
      </AnimatePresence>

      {/* ── Noise texture overlay ── */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* ── Background Particles ── */}
      <BackgroundParticles condition={condition} />

      {/* ── Content ── */}
      <div className="relative z-10 min-h-dvh flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-40 px-4 pt-safe-top pt-4 pb-3"
          style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
        >
          <div className="max-w-6xl mx-auto flex items-center gap-3">
            {/* Logo */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}
              >
                <Cloud className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-lg hidden sm:block tracking-tight">
                WeatherHub
              </span>
            </div>

            {/* Search Bar */}
            <div className="flex-1">
              <SearchBar />
            </div>

            {/* Unit Toggle */}
            <UnitToggle />
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 px-4 pb-8">
          <div className="max-w-6xl mx-auto space-y-5">

            {/* ── Loading State ── */}
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="lg:grid lg:grid-cols-12 lg:gap-6 pt-4 space-y-5 lg:space-y-0"
                >
                  <div className="lg:col-span-4 space-y-5">
                    <CurrentWeatherSkeleton />
                    <AirQualitySkeleton />
                  </div>
                  <div className="lg:col-span-8 space-y-5">
                    <HourlyForecastSkeleton />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <StatsSkeleton />
                      <WeeklyForecastSkeleton />
                    </div>
                  </div>
                </motion.div>
              ) : isError ? (
                /* ── Error State ── */
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ErrorState
                    type={getErrorType(error as Error)}
                    onRetry={handleRetry}
                  />
                </motion.div>
              ) : data ? (
                /* ── Weather Data ── */
                <motion.div
                  key={city}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="lg:grid lg:grid-cols-12 lg:gap-6 space-y-5 lg:space-y-0"
                >
                  {/* Left Column: Current Weather & Air Quality */}
                  <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                    {/* Current Weather – hero section */}
                    <section
                      className="pt-6 pb-4"
                      aria-label="Current weather conditions"
                    >
                      <CurrentWeather
                        data={data}
                        unit={unit}
                        dayIndex={dayIndex}
                        onDayChange={handleDayChange}
                        historyData={historyData}
                        historyLoading={historyLoading}
                      />
                    </section>

                    {/* Air Quality – showing dynamic selected day's AQI */}
                    {selectedAirQuality && (
                      <section aria-label="Air quality index">
                        <AirQuality airQuality={selectedAirQuality} />
                      </section>
                    )}
                  </div>

                  {/* Right Column: Hourly + Stats & Weekly side-by-side */}
                  <div className="lg:col-span-8 space-y-5">
                    {/* Hourly Forecast – shows hours of selected day */}
                    <AnimatePresence mode="wait">
                      <motion.section
                        key={`hourly-${dayIndex}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3, delay: 0.05 }}
                        className="glass p-5"
                        aria-label="Hourly weather forecast"
                      >
                        <HourlyForecast
                          hours={hourlyData}
                          unit={unit}
                          isToday={isToday}
                        />
                      </motion.section>
                    </AnimatePresence>

                    {/* Stats and Weekly Forecast Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
                      {/* Weather Stats – shows selected day's data */}
                      <AnimatePresence mode="wait">
                        <motion.section
                          key={`stats-${dayIndex}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="glass p-5 h-full"
                          aria-label="Weather statistics"
                        >
                          <WeatherStats
                            current={isToday ? data.current : undefined}
                            selectedDay={selectedDay}
                            isToday={isToday}
                          />
                        </motion.section>
                      </AnimatePresence>

                      {/* Weekly Forecast – highlight selected day */}
                      <section aria-label="7-day weather forecast" className="h-full">
                        <WeeklyForecast
                          forecastDays={data.forecast.forecastday}
                          unit={unit}
                          activeDayIndex={dayIndex}
                          onDaySelect={handleDayChange}
                        />
                      </section>
                    </div>

                    {/* Last updated */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-center pb-4 pt-2"
                    >
                      <p className="text-white/30 text-xs">
                        Last updated: {data.current.last_updated}
                      </p>
                      <button
                        onClick={handleRetry}
                        className="mt-1 inline-flex items-center gap-1 text-white/40 hover:text-white/70 text-xs transition-colors"
                        aria-label="Refresh weather data"
                      >
                        <RefreshCw className="w-3 h-3" />
                        Refresh
                      </button>
                    </motion.div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
