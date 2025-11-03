import React from 'react';
import type { ChartType } from '../types';

interface ChartTypeSelectorProps {
  selected: ChartType;
  onSelect: (type: ChartType) => void;
}

const Button: React.FC<{
  label: string;
  isSelected: boolean;
  onClick: () => void;
}> = ({ label, isSelected, onClick }) => {
  const baseClasses = "px-3 py-1 text-sm font-medium rounded-md focus:outline-none transition-colors duration-200";
  const selectedClasses = "bg-blue-600 text-white";
  const unselectedClasses = "bg-gray-700/50 text-gray-300 hover:bg-gray-600/50";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
    >
      {label}
    </button>
  );
};


export const ChartTypeSelector: React.FC<ChartTypeSelectorProps> = ({ selected, onSelect }) => {
  return (
    <div className="flex items-center space-x-2 bg-dark-bg p-1 rounded-lg border border-dark-border">
      <Button 
        label="Line" 
        isSelected={selected === 'line'} 
        onClick={() => onSelect('line')} 
      />
      <Button 
        label="Candlestick" 
        isSelected={selected === 'candlestick'} 
        onClick={() => onSelect('candlestick')} 
      />
    </div>
  );
};