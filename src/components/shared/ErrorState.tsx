'use client';

import { motion } from 'framer-motion';
import { CloudOff, RefreshCw, AlertTriangle } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  type?: 'notfound' | 'network' | 'apikey';
}

const ERROR_CONFIGS = {
  notfound: {
    icon: CloudOff,
    title: 'City Not Found',
    description: 'We couldn\'t find weather data for this location. Try a different city name.',
    color: 'text-blue-300',
  },
  network: {
    icon: RefreshCw,
    title: 'Connection Error',
    description: 'Unable to reach the weather service. Check your internet connection and try again.',
    color: 'text-orange-300',
  },
  apikey: {
    icon: AlertTriangle,
    title: 'API Key Missing',
    description: 'Please add your WeatherAPI key to NEXT_PUBLIC_WEATHER_API_KEY in .env.local',
    color: 'text-yellow-300',
  },
};

export default function ErrorState({
  message,
  onRetry,
  type = 'notfound',
}: ErrorStateProps) {
  const config = ERROR_CONFIGS[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
        className={`mb-5 ${config.color}`}
      >
        <Icon className="w-16 h-16 mx-auto opacity-80" strokeWidth={1.5} />
      </motion.div>

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-white font-bold text-xl mb-2"
      >
        {config.title}
      </motion.h3>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="text-white/60 text-sm max-w-xs leading-relaxed mb-1"
      >
        {message ?? config.description}
      </motion.p>

      {onRetry && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          onClick={onRetry}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-semibold text-sm transition-all"
          style={{
            background: 'rgba(255,255,255,0.18)',
            border: '1px solid rgba(255,255,255,0.25)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </motion.button>
      )}
    </motion.div>
  );
}
