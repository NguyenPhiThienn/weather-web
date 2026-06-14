'use client';

import { motion } from 'framer-motion';
import { Droplets, Wind, Gauge, Eye, Sun, Zap } from 'lucide-react';
import type { CurrentWeatherData } from '@/types/weather.types';

interface WeatherStatsProps {
  current: CurrentWeatherData;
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

export default function WeatherStats({ current }: WeatherStatsProps) {
  const stats = [
    {
      icon: <Droplets className="w-4 h-4" />,
      label: 'Humidity',
      value: `${current.humidity}%`,
      subvalue: current.humidity > 70 ? 'High humidity' : current.humidity < 30 ? 'Low humidity' : 'Comfortable',
      delay: 0,
    },
    {
      icon: <Wind className="w-4 h-4" />,
      label: 'Wind',
      value: `${Math.round(current.wind_kph)} km/h`,
      subvalue: `${current.wind_dir} · Gust ${Math.round(current.gust_kph)} km/h`,
      delay: 0.05,
    },
    {
      icon: <Gauge className="w-4 h-4" />,
      label: 'Pressure',
      value: `${Math.round(current.pressure_mb)}`,
      subvalue: 'hPa',
      delay: 0.1,
    },
    {
      icon: <Eye className="w-4 h-4" />,
      label: 'Visibility',
      value: `${current.vis_km} km`,
      subvalue: current.vis_km >= 10 ? 'Clear' : current.vis_km >= 5 ? 'Moderate' : 'Low',
      delay: 0.15,
    },
    {
      icon: <Zap className="w-4 h-4" />,
      label: 'Cloud Cover',
      value: `${current.cloud}%`,
      subvalue: current.cloud < 25 ? 'Clear skies' : current.cloud < 50 ? 'Partly cloudy' : 'Overcast',
      delay: 0.2,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-3 px-1">
        Weather Details
      </h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}

        {/* UV Index card – full width feel with bar */}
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
          <UVBar uv={current.uv} />
        </motion.div>
      </div>
    </motion.div>
  );
}
