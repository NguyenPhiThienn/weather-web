'use client';

import { motion } from 'framer-motion';
import { Droplets, Wind, Gauge, Eye, Sun, Zap } from 'lucide-react';
import type { CurrentWeatherData, ForecastDay } from '@/types/weather.types';

interface WeatherStatsProps {
  /** Live current data — only available when isToday=true */
  current?: CurrentWeatherData;
  /** The forecast day object for the selected date */
  selectedDay?: ForecastDay;
  isToday: boolean;
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subvalue?: string;
  delay?: number;
}

function StatCard({ icon, label, value, subvalue, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03, y: -2 }}
      className="glass-card relative p-4 overflow-hidden group"
    >
      {/* Subtle glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.08), transparent 70%)' }}
      />

      <div className="flex items-center gap-2 mb-2.5">
        <div className="text-white/60">{icon}</div>
        <span className="text-white/60 text-xs font-medium uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-white font-bold text-xl leading-none">{value}</p>
      {subvalue && <p className="text-white/50 text-xs mt-1">{subvalue}</p>}
    </motion.div>
  );
}

function UVBar({ uv }: { uv: number }) {
  const getUVLabel = (uv: number) => {
    if (uv <= 2) return { label: 'Low', color: 'bg-green-400' };
    if (uv <= 5) return { label: 'Moderate', color: 'bg-yellow-400' };
    if (uv <= 7) return { label: 'High', color: 'bg-orange-400' };
    if (uv <= 10) return { label: 'Very High', color: 'bg-red-400' };
    return { label: 'Extreme', color: 'bg-purple-400' };
  };
  const { label, color } = getUVLabel(uv);
  const pct = Math.min((uv / 11) * 100, 100);

  return (
    <div className="mt-1.5">
      <div className="flex justify-between items-center mb-1">
        <span className="text-white font-bold text-xl">{uv}</span>
        <span className="text-white/60 text-xs">{label}</span>
      </div>
      <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </div>
    </div>
  );
}

export default function WeatherStats({ current, selectedDay, isToday }: WeatherStatsProps) {
  // Build stats from the best available data source
  const humidity = isToday && current ? current.humidity : selectedDay?.day?.avghumidity;
  const windKph = isToday && current ? current.wind_kph : selectedDay?.day?.maxwind_kph;
  const windDir = isToday && current ? current.wind_dir : undefined;
  const gustKph = isToday && current ? current.gust_kph : undefined;
  const pressureMb = isToday && current ? current.pressure_mb : undefined;
  const visKm = isToday && current ? current.vis_km : selectedDay?.day?.avgvis_km;
  const cloud = isToday && current ? current.cloud : undefined;
  const uv = isToday && current ? current.uv : selectedDay?.day?.uv;
  const precipMm = selectedDay?.day?.totalprecip_mm;
  const rainChance = selectedDay?.day?.daily_chance_of_rain;

  const stats = [
    humidity !== undefined && {
      icon: <Droplets className="w-4 h-4" />,
      label: 'Humidity',
      value: `${Math.round(humidity)}%`,
      subvalue: humidity > 70 ? 'High humidity' : humidity < 30 ? 'Low humidity' : 'Comfortable',
      delay: 0,
    },
    windKph !== undefined && {
      icon: <Wind className="w-4 h-4" />,
      label: 'Wind',
      value: `${Math.round(windKph)} km/h`,
      subvalue: windDir
        ? `${windDir}${gustKph ? ` · Gust ${Math.round(gustKph)} km/h` : ''}`
        : `Max wind`,
      delay: 0.05,
    },
    pressureMb !== undefined && {
      icon: <Gauge className="w-4 h-4" />,
      label: 'Pressure',
      value: `${Math.round(pressureMb)}`,
      subvalue: 'hPa',
      delay: 0.1,
    },
    // For non-today days without pressure: show precipitation instead
    !isToday && precipMm !== undefined && pressureMb === undefined && {
      icon: <Droplets className="w-4 h-4" />,
      label: 'Precipitation',
      value: `${precipMm.toFixed(1)} mm`,
      subvalue: rainChance !== undefined ? `${rainChance}% chance` : undefined,
      delay: 0.1,
    },
    visKm !== undefined && {
      icon: <Eye className="w-4 h-4" />,
      label: 'Visibility',
      value: `${visKm} km`,
      subvalue: visKm >= 10 ? 'Clear' : visKm >= 5 ? 'Moderate' : 'Low',
      delay: 0.15,
    },
    cloud !== undefined && {
      icon: <Zap className="w-4 h-4" />,
      label: 'Cloud Cover',
      value: `${cloud}%`,
      subvalue: cloud < 25 ? 'Clear skies' : cloud < 50 ? 'Partly cloudy' : 'Overcast',
      delay: 0.2,
    },
    // For non-today: show rain chance if not shown above
    !isToday && rainChance !== undefined && precipMm === undefined && {
      icon: <Zap className="w-4 h-4" />,
      label: 'Rain Chance',
      value: `${rainChance}%`,
      subvalue: rainChance > 70 ? 'High chance' : rainChance > 30 ? 'Moderate' : 'Low',
      delay: 0.2,
    },
  ].filter(Boolean) as StatCardProps[];

  const sectionTitle = isToday ? 'Weather Details' : 'Forecast Details';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-3 px-1">
        {sectionTitle}
      </h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}

        {/* UV Index card */}
        {uv !== undefined && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.03, y: -2 }}
            className="glass-card relative p-4 overflow-hidden group"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
              style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.08), transparent 70%)' }}
            />
            <div className="flex items-center gap-2 mb-2.5">
              <Sun className="w-4 h-4 text-white/60" />
              <span className="text-white/60 text-xs font-medium uppercase tracking-wider">UV Index</span>
            </div>
            <UVBar uv={uv} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
