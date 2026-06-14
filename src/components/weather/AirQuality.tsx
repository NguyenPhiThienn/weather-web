'use client';

import { motion } from 'framer-motion';
import { Wind, Activity, Leaf } from 'lucide-react';
import type { AirQualityData } from '@/types/weather.types';
import { AQI_LEVELS } from '@/constants';
import { getAQIProgressColor } from '@/lib/utils';

interface AirQualityProps {
  airQuality?: AirQualityData;
}

interface PollutantCardProps {
  label: string;
  value: number;
  unit: string;
  icon: React.ReactNode;
  delay: number;
}

function PollutantCard({ label, value, unit, icon, delay }: PollutantCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.04, y: -2 }}
      className="glass-card flex flex-col items-center gap-1.5 p-3.5"
    >
      <div className="text-white/50">{icon}</div>
      <span className="text-white/60 text-xs font-medium">{label}</span>
      <span className="text-white font-bold text-base leading-none">{value.toFixed(1)}</span>
      <span className="text-white/40 text-[10px]">{unit}</span>
    </motion.div>
  );
}

export default function AirQuality({ airQuality }: AirQualityProps) {
  if (!airQuality) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="glass p-5 flex flex-col min-h-[220px]"
      >
        <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-4">
          Air Quality
        </h2>
        <div className="flex flex-col items-center justify-center flex-1 py-4 text-center">
          <Activity className="w-8 h-8 text-white/30 mb-2 animate-pulse" />
          <p className="text-white/75 text-sm font-semibold">Data Not Available</p>
          <p className="text-white/45 text-xs mt-1 max-w-[200px]">
            Air quality history is not provided by the weather service plan.
          </p>
        </div>
      </motion.div>
    );
  }

  const aqiIndex = airQuality['us-epa-index'];
  const aqiInfo = AQI_LEVELS[aqiIndex] ?? AQI_LEVELS[1];
  const aqiPct = Math.min(((aqiIndex - 1) / 5) * 100, 100);

  const pollutants = [
    {
      label: 'CO',
      value: airQuality.co,
      unit: 'μg/m³',
      icon: <Wind className="w-4 h-4" />,
      delay: 0.1,
    },
    {
      label: 'NO₂',
      value: airQuality.no2,
      unit: 'μg/m³',
      icon: <Activity className="w-4 h-4" />,
      delay: 0.15,
    },
    {
      label: 'O₃',
      value: airQuality.o3,
      unit: 'μg/m³',
      icon: <Leaf className="w-4 h-4" />,
      delay: 0.2,
    },
    {
      label: 'PM2.5',
      value: airQuality.pm2_5,
      unit: 'μg/m³',
      icon: <Activity className="w-4 h-4" />,
      delay: 0.25,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="glass p-5"
    >
      <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-4">
        Air Quality
      </h2>

      {/* AQI Main */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-white font-bold text-4xl leading-none">{aqiIndex}</span>
            <span className="text-white/60 text-sm">/ 6</span>
          </div>
          <p className="text-white/70 text-sm mt-1">US EPA Index</p>
        </div>

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${aqiInfo.bgColor}`}
        >
          {aqiInfo.label}
        </motion.span>
      </div>

      {/* Progress bar */}
      <div className="mb-5">
        <div className="h-2 bg-white/15 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${getAQIProgressColor(aqiIndex)}`}
            initial={{ width: 0 }}
            animate={{ width: `${aqiPct}%` }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-white/30 text-[10px]">
          <span>Good</span>
          <span>Moderate</span>
          <span>Hazardous</span>
        </div>
      </div>

      {/* Pollutants grid */}
      <div className="grid grid-cols-4 gap-2">
        {pollutants.map((p) => (
          <PollutantCard key={p.label} {...p} />
        ))}
      </div>
    </motion.div>
  );
}
