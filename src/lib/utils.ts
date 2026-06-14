import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { WeatherConditionType } from '@/types/weather.types';
import { WEATHER_CONDITION_MAP } from '@/constants';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getWeatherCondition(code: number, isDay: number): WeatherConditionType {
  if (isDay === 0) return 'night';
  return WEATHER_CONDITION_MAP[code] ?? 'default';
}

export function formatTemp(temp: number, unit: 'C' | 'F'): string {
  return `${Math.round(temp)}°${unit}`;
}

export function convertTemp(tempC: number, unit: 'C' | 'F'): number {
  if (unit === 'F') return (tempC * 9) / 5 + 32;
  return tempC;
}

export function formatTime(timeStr: string): string {
  const date = new Date(timeStr);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

export function formatHour(timeStr: string): string {
  const date = new Date(timeStr);
  const hours = date.getHours();
  if (hours === 0) return '12 AM';
  if (hours === 12) return '12 PM';
  return hours < 12 ? `${hours} AM` : `${hours - 12} PM`;
}

export function formatDay(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatLocalTime(localtime: string): string {
  const date = new Date(localtime);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatDate(localtime: string): string {
  const date = new Date(localtime);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export function getWindDirection(degree: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degree / 45) % 8;
  return directions[index];
}

export function getAQIProgressColor(aqiIndex: number): string {
  const colors: Record<number, string> = {
    1: 'bg-emerald-400',
    2: 'bg-yellow-400',
    3: 'bg-orange-400',
    4: 'bg-red-400',
    5: 'bg-purple-400',
    6: 'bg-rose-600',
  };
  return colors[aqiIndex] ?? 'bg-gray-400';
}

export function getWeatherIconUrl(iconUrl: string): string {
  if (iconUrl.startsWith('//')) return `https:${iconUrl}`;
  return iconUrl;
}
