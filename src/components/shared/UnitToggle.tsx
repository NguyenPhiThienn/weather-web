'use client';

import { motion } from 'framer-motion';
import useWeatherStore from '@/store/weather.store';

export default function UnitToggle() {
  const { unit, setUnit } = useWeatherStore();

  return (
    <div
      className="flex items-center rounded-full p-0.5"
      style={{
        background: 'rgba(255,255,255,0.12)',
        border: '1px solid rgba(255,255,255,0.2)',
        backdropFilter: 'blur(12px)',
      }}
      role="radiogroup"
      aria-label="Temperature unit"
    >
      {(['C', 'F'] as const).map((u) => (
        <button
          key={u}
          role="radio"
          aria-checked={unit === u}
          onClick={() => setUnit(u)}
          className="relative px-3 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200"
        >
          {unit === u && (
            <motion.div
              layoutId="unit-pill"
              className="absolute inset-0 rounded-full bg-white/25"
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            />
          )}
          <span className={`relative z-10 ${unit === u ? 'text-white' : 'text-white/50'}`}>
            °{u}
          </span>
        </button>
      ))}
    </div>
  );
}
