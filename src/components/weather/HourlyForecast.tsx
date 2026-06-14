'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Droplets } from 'lucide-react';
import type { HourData } from '@/types/weather.types';
import { formatHour, convertTemp, getWeatherIconUrl } from '@/lib/utils';

interface HourlyForecastProps {
  hours: HourData[];
  unit: 'C' | 'F';
  isToday: boolean;
}

interface HourCardProps {
  hour: HourData;
  unit: 'C' | 'F';
  index: number;
  isNow: boolean;
}

function HourCard({ hour, unit, index, isNow }: HourCardProps) {
  const temp = convertTemp(hour.temp_c, unit);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      className={`flex-shrink-0 flex flex-col items-center gap-2 px-4 py-4 rounded-2xl transition-all duration-300 ${
        isNow
          ? 'bg-white/25 border border-white/40 shadow-lg shadow-black/20'
          : 'bg-white/10 border border-white/15 hover:bg-white/18'
      }`}
      style={{ backdropFilter: 'blur(20px)', minWidth: '72px' }}
    >
      <span className={`text-xs font-semibold ${isNow ? 'text-white' : 'text-white/60'}`}>
        {isNow ? 'Now' : formatHour(hour.time)}
      </span>

      <div className="relative w-10 h-10">
        <Image
          src={getWeatherIconUrl(hour.condition.icon)}
          alt={hour.condition.text}
          fill
          className="object-contain"
          unoptimized
        />
      </div>

      <span className={`text-sm font-bold ${isNow ? 'text-white' : 'text-white/90'}`}>
        {Math.round(temp)}°
      </span>

      {hour.chance_of_rain > 0 && (
        <div className="flex items-center gap-0.5">
          <Droplets className="w-2.5 h-2.5 text-blue-300" />
          <span className="text-blue-300 text-xs">{hour.chance_of_rain}%</span>
        </div>
      )}
    </motion.div>
  );
}

export default function HourlyForecast({ hours, unit, isToday }: HourlyForecastProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const now = new Date();

  // For today: first upcoming hour is "Now". For other days: no "Now" label.
  const labelTitle = isToday ? 'Hourly Forecast' : 'Hourly Breakdown';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-3 px-1">
        {labelTitle}
      </h2>

      <div
        ref={scrollRef}
        className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/20"
        style={{ scrollbarWidth: 'thin' }}
        role="list"
        aria-label="Hourly weather forecast"
      >
        {hours.length > 0 ? (
          hours.map((hour, index) => {
            const hourDate = new Date(hour.time);
            // "Now" = first card when viewing today, or closest hour for today's data
            const isNow = isToday && index === 0;
            // For past hours in yesterday: no "Now" highlight
            const isPast = !isToday && hourDate < now;
            return (
              <HourCard
                key={hour.time_epoch}
                hour={hour}
                unit={unit}
                index={index}
                isNow={isNow && !isPast}
              />
            );
          })
        ) : (
          <p className="text-white/40 text-sm py-4 px-2">No hourly data available</p>
        )}
      </div>
    </motion.div>
  );
}
