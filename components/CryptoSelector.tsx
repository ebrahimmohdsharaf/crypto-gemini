
import React, { useState, useEffect, useRef } from 'react';
import type { Crypto } from '../types';
import { CRYPTOCURRENCIES } from '../constants';
import { ChevronDownIcon } from './icons';

interface CryptoSelectorProps {
  selected: Crypto;
  onSelect: (crypto: Crypto) => void;
}

export const CryptoSelector: React.FC<CryptoSelectorProps> = ({ selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleSelect = (crypto: Crypto) => {
    onSelect(crypto);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full md:max-w-xs">
      <label className="block text-sm font-medium text-gray-400 mb-2">Select Cryptocurrency</label>
      <button
        type="button"
        className="relative w-full bg-dark-bg border border-dark-border rounded-lg shadow-sm pl-3 pr-10 py-3 text-left cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="flex items-center">
          <selected.icon className="h-6 w-6" />
          <span className="ml-3 block truncate font-medium text-white">{selected.name}</span>
          <span className="ml-2 text-gray-500">{selected.symbol}</span>
        </span>
        <span className="ml-3 absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <ChevronDownIcon className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''}`} />
        </span>
      </button>

      {isOpen && (
        <ul
          className="absolute z-10 mt-1 w-full bg-dark-card border border-dark-border shadow-lg max-h-56 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm"
          role="listbox"
        >
          {CRYPTOCURRENCIES.map((crypto) => (
            <li
              key={crypto.id}
              className="text-gray-200 cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-gray-700"
              onClick={() => handleSelect(crypto)}
              role="option"
              aria-selected={crypto.id === selected.id}
            >
              <div className="flex items-center">
                <crypto.icon className="h-6 w-6" />
                <span className="font-medium ml-3 block truncate">{crypto.name}</span>
                <span className="text-gray-500 ml-2">{crypto.symbol}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
