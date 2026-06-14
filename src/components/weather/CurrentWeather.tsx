'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Clock, Calendar, Thermometer, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import type { ForecastResponse, ForecastDay } from '@/types/weather.types';
import { formatTemp, formatLocalTime, formatDate, getWeatherIconUrl, convertTemp, cn } from '@/lib/utils';
import { useYesterdayWeather } from '@/hooks/useWeather';

interface CurrentWeatherProps {
  data: ForecastResponse;
  unit: 'C' | 'F';
}

function getRelativeLabel(index: number, forecastDays: ForecastDay[]): string {
  if (index === -1) return 'Yesterday';
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  const date = new Date(forecastDays[index].date + 'T00:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}

export default function CurrentWeather({ data, unit }: CurrentWeatherProps) {
  const { location, current, forecast } = data;
  const forecastDays = forecast.forecastday;
  const totalDays = forecastDays.length;

  // dayIndex: -1 = yesterday, 0 = today, 1 = tomorrow, ...
  const [dayIndex, setDayIndex] = useState(0);

  // Prefetch / load yesterday data
  const { data: yesterdayData, isLoading: yesterdayLoading } = useYesterdayWeather(location.name);
  const yesterdayDay = yesterdayData?.forecast?.forecastday?.[0];

  const isYesterday = dayIndex === -1;
  const isToday = dayIndex === 0;

  // Resolve which ForecastDay object to display
  const selectedDay: ForecastDay | undefined = isYesterday
    ? yesterdayDay
    : forecastDays[dayIndex];

  // Temperature
  const temp = isToday
    ? convertTemp(current.temp_c, unit)
    : selectedDay
    ? convertTemp(selectedDay.day.avgtemp_c, unit)
    : null;

  const feelsLike = isToday ? convertTemp(current.feelslike_c, unit) : null;

  const maxTemp = selectedDay ? convertTemp(selectedDay.day.maxtemp_c, unit) : null;
  const minTemp = selectedDay ? convertTemp(selectedDay.day.mintemp_c, unit) : null;

  const conditionText = isToday
    ? current.condition.text
    : selectedDay?.day?.condition?.text ?? '';
  const conditionIcon = isToday
    ? current.condition.icon
    : selectedDay?.day?.condition?.icon ?? current.condition.icon;

  const handlePrev = () => setDayIndex((i) => Math.max(-1, i - 1));
  const handleNext = () => setDayIndex((i) => Math.min(totalDays - 1, i + 1));

  const canGoPrev = dayIndex > -1;
  const canGoNext = dayIndex < totalDays - 1;

  // While loading yesterday & user is on yesterday view, show spinner
  const showSpinner = isYesterday && yesterdayLoading;

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="text-center text-white"
    >
      {/* Location */}
      <motion.div variants={itemVariants} className="flex items-center justify-center gap-1.5 mb-1">
        <MapPin className="w-4 h-4 text-white/70" />
        <span className="text-white/80 font-medium text-sm tracking-wide">
          {location.name}, {location.country}
        </span>
      </motion.div>

      {/* Date & Time */}
      <motion.div variants={itemVariants} className="flex items-center justify-center gap-3 mb-6 text-white/60 text-xs">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {formatLocalTime(location.localtime)}
        </span>
        <span className="w-px h-3 bg-white/30" />
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {formatDate(location.localtime)}
        </span>
      </motion.div>

      {/* Weather Icon */}
      <motion.div
        variants={itemVariants}
        className="flex justify-center mb-4"
        whileHover={{ scale: 1.05, rotate: 3 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={dayIndex + '-icon'}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
            className="relative w-28 h-28 drop-shadow-2xl"
          >
            {showSpinner ? (
              <div className="w-full h-full flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-white/60 animate-spin" />
              </div>
            ) : (
              <Image
                src={getWeatherIconUrl(conditionIcon)}
                alt={conditionText}
                fill
                className="object-contain"
                priority
                unoptimized
              />
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Temperature + Day Navigation */}
      <motion.div variants={itemVariants} className="flex items-center justify-center gap-4">

        {/* Left arrow — go to yesterday */}
        <button
          onClick={handlePrev}
          disabled={!canGoPrev}
          aria-label="Previous day"
          className={cn(
            'p-2 rounded-full transition-all duration-200',
            canGoPrev
              ? 'bg-white/15 hover:bg-white/30 text-white active:scale-95 cursor-pointer'
              : 'text-white/20 cursor-not-allowed'
          )}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Temperature */}
        <AnimatePresence mode="wait">
          <motion.p
            key={dayIndex + '-temp'}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="font-bold leading-none tracking-tighter"
            style={{ fontSize: 'clamp(5rem, 15vw, 8rem)', textShadow: '0 4px 30px rgba(0,0,0,0.2)' }}
          >
            {showSpinner
              ? '—°'
              : temp !== null
              ? `${Math.round(temp)}°`
              : '—°'}
          </motion.p>
        </AnimatePresence>

        {/* Right arrow — go to tomorrow / future days */}
        <button
          onClick={handleNext}
          disabled={!canGoNext}
          aria-label="Next day"
          className={cn(
            'p-2 rounded-full transition-all duration-200',
            canGoNext
              ? 'bg-white/15 hover:bg-white/30 text-white active:scale-95 cursor-pointer'
              : 'text-white/20 cursor-not-allowed'
          )}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </motion.div>

      {/* Day label badge */}
      <AnimatePresence mode="wait">
        <motion.div
          key={dayIndex + '-label'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-1 mb-2 flex justify-center"
        >
          {!isToday && (
            <span
              className="px-3 py-0.5 rounded-full text-xs font-semibold text-white/80 tracking-wide"
              style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
            >
              {getRelativeLabel(dayIndex, forecastDays)}
            </span>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Condition text */}
      <AnimatePresence mode="wait">
        <motion.p
          key={dayIndex + '-cond'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="text-white/90 text-xl font-semibold mb-3"
        >
          {showSpinner ? 'Loading...' : conditionText}
        </motion.p>
      </AnimatePresence>

      {/* Min/Max */}
      {maxTemp !== null && minTemp !== null && !showSpinner && (
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 mb-2">
          <span className="text-white/80 text-sm font-medium">
            H: {formatTemp(maxTemp, unit)}
          </span>
          <span className="w-px h-4 bg-white/30" />
          <span className="text-white/60 text-sm font-medium">
            L: {formatTemp(minTemp, unit)}
          </span>
        </motion.div>
      )}

      {/* Feels like – today only */}
      {isToday && feelsLike !== null && (
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}
        >
          <Thermometer className="w-3.5 h-3.5 text-white/70" />
          <span className="text-white/80 text-sm">
            Feels like <strong className="text-white">{formatTemp(feelsLike, unit)}</strong>
          </span>
        </motion.div>
      )}

      {/* Sunrise / Sunset */}
      {selectedDay?.astro && !showSpinner && (
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-6 mt-5"
        >
          <div className="text-center">
            <p className="text-white/50 text-xs mb-0.5">Sunrise</p>
            <p className="text-white/80 text-sm font-semibold">{selectedDay.astro.sunrise}</p>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="text-center">
            <p className="text-white/50 text-xs mb-0.5">Sunset</p>
            <p className="text-white/80 text-sm font-semibold">{selectedDay.astro.sunset}</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
