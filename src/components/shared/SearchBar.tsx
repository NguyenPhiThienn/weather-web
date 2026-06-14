'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, X, Loader2, Navigation } from 'lucide-react';
import { useSearchCities } from '@/hooks/useWeather';
import { getWeatherByCoords } from '@/services/weather.service';
import useWeatherStore from '@/store/weather.store';
import { cn } from '@/lib/utils';
import { DEBOUNCE_DELAY } from '@/constants';

export default function SearchBar() {
  const { city, setCity } = useWeatherStore();
  const [query, setQuery] = useState('');
  const [inputFocused, setInputFocused] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounce query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, DEBOUNCE_DELAY);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: searchResults, isFetching: isSearching } = useSearchCities(debouncedQuery);

  const handleSelectCity = useCallback(
    (name: string, region: string, country: string) => {
      const fullName = region ? `${name}, ${region}, ${country}` : `${name}, ${country}`;
      setCity(fullName);
      setQuery('');
      setDebouncedQuery('');
      setInputFocused(false);
      inputRef.current?.blur();
    },
    [setCity]
  );

  const handleGPSLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const data = await getWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          );
          setCity(data.location.name + ', ' + data.location.country);
        } catch {
          alert('Could not fetch weather for your location.');
        } finally {
          setGpsLoading(false);
        }
      },
      () => {
        setGpsLoading(false);
        alert('Unable to retrieve your location.');
      }
    );
  }, [setCity]);

  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
    inputRef.current?.focus();
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setInputFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const showDropdown =
    inputFocused && debouncedQuery.length >= 2 && (isSearching || (searchResults && searchResults.length > 0));

  return (
    <div className="relative w-full max-w-lg mx-auto" role="search" aria-label="Search weather by city">
      <div
        className={cn(
          'flex items-center gap-2 px-4 py-3 rounded-2xl transition-all duration-300',
          'bg-white/15 backdrop-blur-xl border',
          inputFocused
            ? 'border-white/50 shadow-lg shadow-black/20'
            : 'border-white/20 hover:border-white/35'
        )}
      >
        <Search className="w-5 h-5 text-white/70 flex-shrink-0" />
        <input
          ref={inputRef}
          id="city-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setInputFocused(true)}
          placeholder={`Search city… (e.g. ${city})`}
          className="flex-1 bg-transparent text-white placeholder:text-white/50 outline-none text-sm font-medium"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
        />
        <div className="flex items-center gap-1">
          {isSearching && <Loader2 className="w-4 h-4 text-white/60 animate-spin" />}
          {query && !isSearching && (
            <button
              onClick={handleClear}
              className="p-1 rounded-full hover:bg-white/20 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-4 h-4 text-white/70" />
            </button>
          )}
          <button
            onClick={handleGPSLocation}
            disabled={gpsLoading}
            className={cn(
              'p-1.5 rounded-full hover:bg-white/20 transition-colors',
              gpsLoading && 'opacity-50 cursor-not-allowed'
            )}
            aria-label="Use my location"
            title="Use my current location"
          >
            {gpsLoading ? (
              <Loader2 className="w-4 h-4 text-white/70 animate-spin" />
            ) : (
              <Navigation className="w-4 h-4 text-white/70" />
            )}
          </button>
        </div>
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 z-50 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.22)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
            }}
            role="listbox"
            aria-label="Search results"
          >
            {isSearching ? (
              <div className="p-4 flex items-center gap-3 text-white/60 text-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                Searching cities…
              </div>
            ) : (
              searchResults?.map((result) => (
                <button
                  key={result.id}
                  role="option"
                  onClick={() => handleSelectCity(result.name, result.region, result.country)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors text-left group"
                >
                  <MapPin className="w-4 h-4 text-white/40 group-hover:text-white/70 flex-shrink-0 transition-colors" />
                  <div>
                    <p className="text-white font-medium text-sm">{result.name}</p>
                    <p className="text-white/50 text-xs">
                      {[result.region, result.country].filter(Boolean).join(', ')}
                    </p>
                  </div>
                </button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
