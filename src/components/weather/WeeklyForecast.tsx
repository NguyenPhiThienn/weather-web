'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Droplets } from 'lucide-react';
import type { ForecastDay } from '@/types/weather.types';
import { formatDay, convertTemp, getWeatherIconUrl } from '@/lib/utils';

interface WeeklyForecastProps {
  forecastDays: ForecastDay[];
  unit: 'C' | 'F';
  /** Currently active day index (0 = today, 1 = tomorrow, ...). -1 means yesterday. */
  activeDayIndex: number;
  /** Called when a day row is clicked */
  onDaySelect: (index: number) => void;
}

interface DayRowProps {
  day: ForecastDay;
  unit: 'C' | 'F';
  index: number;
  globalMin: number;
  globalMax: number;
  isActive: boolean;
  onClick: () => void;
}

function DayRow({ day, unit, index, globalMin, globalMax, isActive, onClick }: DayRowProps) {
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
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      className={`
        flex items-center gap-3 py-3 border-b border-white/10 last:border-0
        rounded-xl px-2 -mx-2 cursor-pointer transition-all duration-200
        ${isActive
          ? 'bg-white/15 border-white/0'
          : 'hover:bg-white/8'
        }
      `}
    >
      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="active-day-indicator"
          className="absolute left-0 w-0.5 h-8 bg-white/70 rounded-full"
          style={{ marginLeft: '-8px' }}
        />
      )}

      {/* Day name */}
      <div className="w-16 flex-shrink-0">
        <span className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-white/80'}`}>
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
              background: isActive
                ? 'linear-gradient(90deg, #93c5fd, #fde68a)'
                : 'linear-gradient(90deg, #60a5fa, #f97316)',
            }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.06 }}
          />
        </div>
        <span className={`text-xs w-8 flex-shrink-0 font-semibold ${isActive ? 'text-white' : 'text-white/80'}`}>
          {Math.round(maxTemp)}°
        </span>
      </div>
    </motion.div>
  );
}

export default function WeeklyForecast({ forecastDays, unit, activeDayIndex, onDaySelect }: WeeklyForecastProps) {
  const globalMin = Math.min(...forecastDays.map((d) => d.day.mintemp_c));
  const globalMax = Math.max(...forecastDays.map((d) => d.day.maxtemp_c));

  const pastDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const offset = -7 + i; // -7, -6, -5, -4, -3, -2, -1
      const d = new Date();
      d.setDate(d.getDate() + offset);
      return {
        index: offset,
        label: offset === -1
          ? 'Yesterday'
          : d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      };
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass p-5"
    >
      {/* History selection pills */}
      <div className="mb-5">
        <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-3">
          History (Past 7 Days)
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {pastDays.map((p) => {
            const isActive = activeDayIndex === p.index;
            return (
              <button
                key={p.index}
                onClick={() => onDaySelect(p.index)}
                className={`
                  px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200
                  ${isActive
                    ? 'bg-white text-blue-900 shadow-md font-bold scale-105'
                    : 'bg-white/10 hover:bg-white/20 text-white/90 active:scale-95'
                  }
                `}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-white/10 my-4" />

      <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-3">
        7-Day Forecast
      </h2>

      <div role="list" aria-label="7-day weather forecast" className="relative">
        {forecastDays.map((day, index) => (
          <DayRow
            key={day.date}
            day={day}
            unit={unit}
            index={index}
            globalMin={globalMin}
            globalMax={globalMax}
            isActive={activeDayIndex === index}
            onClick={() => onDaySelect(index)}
          />
        ))}
      </div>
    </motion.div>
  );
}
