import React from 'react';
import { getWeatherIcon } from '../utils/weatherIcons';

interface CurrentWeatherProps {
  temperature?: number;
  weatherDescription?: string;
  weatherCode?: number;
  feelsLike?: number;
  windSpeed?: number;
}

function feelsLikeNote(temperature: number, feelsLike: number): string {
  const diff = feelsLike - temperature;
  if (diff === 0) return 'Same as actual';
  return `${Math.abs(diff)}° ${diff > 0 ? 'warmer' : 'cooler'} than actual`;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({
  temperature = 18,
  weatherDescription = 'Partly cloudy',
  weatherCode = 2,
  feelsLike = 16,
  windSpeed = 22,
}) => {
  return (
    <section aria-labelledby="current-weather-heading" className="card justify-between">
      <div>
        <h2 id="current-weather-heading" className="card-title mb-6">
          Current weather
        </h2>

        {/* Temperature & Weather Icon Row */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="min-w-0">
            <div className="text-5xl sm:text-7xl font-light tracking-tight tabular-nums text-slate-900 dark:text-slate-100">
              {temperature}°C
            </div>
            <p className="accent text-xl font-medium mt-2">{weatherDescription}</p>
          </div>

          <div className="icon-tile w-16 h-16 sm:w-20 sm:h-20 rounded-2xl">
            {getWeatherIcon(weatherCode, 'w-9 h-9 sm:w-11 sm:h-11')}
          </div>
        </div>
      </div>

      {/* Sub-tiles (Feels Like & Wind Speed) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="tile">
          <span className="tile-label">
            <svg className="accent w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M14 14.76V4.5a2 2 0 1 0-4 0v10.26a4 4 0 1 0 4 0Z"
              />
            </svg>
            Feels like
          </span>
          <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {feelsLike}°C
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {feelsLikeNote(temperature, feelsLike)}
          </p>
        </div>

        <div className="tile">
          <span className="tile-label">
            <svg className="accent w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"
              />
            </svg>
            Wind speed
          </span>
          <p className="text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100 mt-1 flex items-baseline gap-1.5">
            {windSpeed}
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">km/h</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CurrentWeather;
