import React from 'react';
import { getWeatherIcon } from '../utils/weatherIcons';

interface ForecastCardProps {
  day: string;
  description: string;
  weatherCode: number;
  lowTemp: number;
  highTemp: number;
}

const ForecastCard: React.FC<ForecastCardProps> = ({
  day,
  description,
  weatherCode,
  lowTemp,
  highTemp,
}) => {
  return (
    <div className="tile flex flex-col justify-between gap-4 sm:min-h-40">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="tile-label pt-1">{day}</span>
          <div className="icon-tile w-10 h-10">
            {getWeatherIcon(weatherCode, 'w-5 h-5')}
          </div>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{description}</p>
      </div>

      {/* High / Low */}
      <p className="flex items-baseline gap-2 tabular-nums">
        <span className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          <span className="sr-only">High </span>
          {highTemp}°
        </span>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          <span className="sr-only">Low </span>
          {lowTemp}°
        </span>
      </p>
    </div>
  );
};

export default ForecastCard;
