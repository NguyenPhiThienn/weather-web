'use client';

import { motion } from 'framer-motion';

export function CurrentWeatherSkeleton() {
  return (
    <div className="text-center animate-pulse">
      {/* Location */}
      <div className="flex justify-center mb-1">
        <div className="h-4 w-40 rounded-full bg-white/20" />
      </div>
      {/* Time */}
      <div className="flex justify-center gap-3 mb-6">
        <div className="h-3 w-20 rounded-full bg-white/15" />
        <div className="h-3 w-24 rounded-full bg-white/15" />
      </div>
      {/* Icon */}
      <div className="flex justify-center mb-4">
        <div className="w-28 h-28 rounded-full bg-white/20" />
      </div>
      {/* Temp */}
      <div className="flex justify-center mb-2">
        <div className="h-24 w-44 rounded-2xl bg-white/20" />
      </div>
      {/* Condition */}
      <div className="flex justify-center mb-3">
        <div className="h-6 w-32 rounded-full bg-white/20" />
      </div>
      {/* Min/max */}
      <div className="flex justify-center gap-4 mb-2">
        <div className="h-4 w-14 rounded-full bg-white/15" />
        <div className="h-4 w-14 rounded-full bg-white/15" />
      </div>
      {/* Feels like */}
      <div className="flex justify-center">
        <div className="h-7 w-36 rounded-full bg-white/15" />
      </div>
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div>
      <div className="h-3 w-28 rounded-full bg-white/20 mb-3 animate-pulse" />
      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-24 rounded-2xl animate-pulse"
            style={{
              background: 'rgba(255,255,255,0.08)',
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function HourlyForecastSkeleton() {
  return (
    <div>
      <div className="h-3 w-32 rounded-full bg-white/20 mb-3 animate-pulse" />
      <div className="flex gap-2.5 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex-shrink-0 h-28 w-[72px] rounded-2xl animate-pulse"
            style={{
              background: 'rgba(255,255,255,0.08)',
              animationDelay: `${i * 0.04}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function WeeklyForecastSkeleton() {
  return (
    <div
      className="rounded-3xl p-5 animate-pulse"
      style={{ background: 'rgba(255,255,255,0.08)' }}
    >
      <div className="h-3 w-28 rounded-full bg-white/20 mb-4" />
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 py-3 border-b border-white/10 last:border-0"
        >
          <div className="h-4 w-14 rounded-full bg-white/15" />
          <div className="w-8 h-8 rounded-full bg-white/15" />
          <div className="flex-1 h-1.5 rounded-full bg-white/15" />
          <div className="h-4 w-10 rounded-full bg-white/15" />
        </div>
      ))}
    </div>
  );
}

export function AirQualitySkeleton() {
  return (
    <div
      className="rounded-3xl p-5 animate-pulse"
      style={{ background: 'rgba(255,255,255,0.08)' }}
    >
      <div className="h-3 w-24 rounded-full bg-white/20 mb-4" />
      <div className="flex justify-between items-start mb-4">
        <div className="h-10 w-16 rounded-xl bg-white/15" />
        <div className="h-7 w-24 rounded-full bg-white/15" />
      </div>
      <div className="h-2 w-full rounded-full bg-white/15 mb-5" />
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 rounded-2xl bg-white/10" />
        ))}
      </div>
    </div>
  );
}

export default function LoadingSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <CurrentWeatherSkeleton />
      <StatsSkeleton />
      <HourlyForecastSkeleton />
      <WeeklyForecastSkeleton />
      <AirQualitySkeleton />
    </motion.div>
  );
}
