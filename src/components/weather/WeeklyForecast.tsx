'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Droplets } from 'lucide-react';
import type { ForecastDay } from '@/types/weather.types';
import { formatDay, convertTemp, getWeatherIconUrl } from '@/lib/utils';

interface WeeklyForecastProps {
  forecastDays: ForecastDay[];
  unit: 'C' | 'F';
}

interface DayRowProps {
  day: ForecastDay;
  unit: 'C' | 'F';
  index: number;
  globalMin: number;
  globalMax: number;
}

function DayRow({ day, unit, index, globalMin, globalMax }: DayRowProps) {
  const maxTemp = convertTemp(day.day.maxtemp_c, unit);
  const minTemp = convertTemp(day.day.mintemp_c, unit);
  const gMin = convertTemp(globalMin, unit);
  const gMax = convertTemp(globalMax, unit);

  const range = gMax - gMin || 1;
  const barLeft = ((minTemp - gMin) / range) * 100;
  const barWidth = ((maxTemp - minTemp) / range) * 100;

  const rainChance = day.day.daily_chance_of_rain;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="flex items-center gap-3 py-3 border-b border-white/10 last:border-0"
      role="listitem"
    >
      {/* Day name */}
      <div className="w-16 flex-shrink-0">
        <span className="text-white font-semibold text-sm">
          {formatDay(day.date)}
        </span>
      </div>

      {/* Icon + Rain */}
      <div className="w-12 flex-shrink-0 flex flex-col items-center gap-0.5">
        <div className="relative w-8 h-8">
          <Image
            src={getWeatherIconUrl(day.day.condition.icon)}
            alt={day.day.condition.text}
            fill
            className="object-contain"
            unoptimized
          />
        </div>
        {rainChance > 0 && (
          <div className="flex items-center gap-0.5">
            <Droplets className="w-2 h-2 text-blue-300" />
            <span className="text-blue-300 text-[10px]">{rainChance}%</span>
          </div>
        )}
      </div>

      {/* Temperature range bar */}
      <div className="flex-1 flex items-center gap-2">
        <span className="text-white/50 text-xs w-8 text-right flex-shrink-0">
          {Math.round(minTemp)}°
        </span>
        <div className="flex-1 h-1.5 bg-white/15 rounded-full relative overflow-hidden">
          <motion.div
            className="absolute h-full rounded-full"
            style={{
              left: `${barLeft}%`,
              width: `${Math.max(barWidth, 5)}%`,
              background: 'linear-gradient(90deg, #60a5fa, #f97316)',
            }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.06 }}
          />
        </div>
        <span className="text-white font-semibold text-xs w-8 flex-shrink-0">
          {Math.round(maxTemp)}°
        </span>
      </div>
    </motion.div>
  );
}

export default function WeeklyForecast({ forecastDays, unit }: WeeklyForecastProps) {
  const globalMin = Math.min(...forecastDays.map((d) => d.day.mintemp_c));
  const globalMax = Math.max(...forecastDays.map((d) => d.day.maxtemp_c));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass p-5"
    >
      <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-3">
        7-Day Forecast
      </h2>

      <div role="list" aria-label="7-day weather forecast">
        {forecastDays.map((day, index) => (
          <DayRow
            key={day.date}
            day={day}
            unit={unit}
            index={index}
            globalMin={globalMin}
            globalMax={globalMax}
          />
        ))}
      </div>
    </motion.div>
  );
}
