import React from 'react';
import { TIME_RANGES } from '../constants';

interface TimeRangeSelectorProps {
  selected: string;
  onSelect: (label: string) => void;
}

export const TimeRangeSelector: React.FC<TimeRangeSelectorProps> = ({ selected, onSelect }) => {
  return (
    <div className="flex items-center space-x-1 sm:space-x-2 bg-dark-bg p-1 rounded-lg border border-dark-border text-xs sm:text-sm">
      {TIME_RANGES.map(({ label }) => (
        <button
          key={label}
          onClick={() => onSelect(label)}
          className={`px-2 py-1 font-medium rounded-md focus:outline-none transition-colors duration-200 ${
            selected === label
              ? 'bg-blue-600 text-white'
              : 'text-gray-400 hover:bg-gray-700/50 hover:text-gray-200'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
