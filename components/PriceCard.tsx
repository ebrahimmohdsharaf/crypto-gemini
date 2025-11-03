import React, { useState, useEffect, useRef } from 'react';
import type { CryptoData } from '../types';

interface PriceCardProps {
  data: CryptoData;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: value < 1 ? 8 : 2,
    }).format(value);
};

const formatLargeNumber = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
        compactDisplay: 'short',
    }).format(value);
};

const PerformanceMetric: React.FC<{label: string, value?: number}> = ({ label, value }) => {
    const isPositive = value !== undefined && value >= 0;
    const formattedValue = value !== undefined ? `${isPositive ? '+' : ''}${value.toFixed(2)}%` : 'N/A';
    const textColor = value === undefined ? 'text-gray-500' : isPositive ? 'text-accent-green' : 'text-accent-red';

    return (
        <div>
            <span className="text-xs text-gray-500 font-medium">{label}</span>
            <p className={`text-sm font-semibold ${textColor}`}>{formattedValue}</p>
        </div>
    );
}

export const PriceCard: React.FC<PriceCardProps> = ({ data }) => {
  const isPositiveChange = data.change24h >= 0;
  const prevPriceRef = useRef<number>();
  const [priceFlash, setPriceFlash] = useState('');

  useEffect(() => {
    if (prevPriceRef.current !== undefined && prevPriceRef.current > 0) {
      const priceDiff = data.price - prevPriceRef.current;
      const percentChange = Math.abs(priceDiff / prevPriceRef.current);

      let flashClasses = '';
      if (priceDiff > 0) {
        flashClasses = percentChange > 0.002 // 0.2% threshold for bigger flash
          ? 'bg-accent-green/40 scale-[1.03]' // Pronounced flash
          : 'bg-accent-green/20';             // Subtle flash
      } else if (priceDiff < 0) {
        flashClasses = percentChange > 0.002
          ? 'bg-accent-red/40 scale-[1.03]'
          : 'bg-accent-red/20';
      }
      setPriceFlash(flashClasses);
    }

    const timer = setTimeout(() => setPriceFlash(''), 500);
    prevPriceRef.current = data.price;

    return () => clearTimeout(timer);
  }, [data.price]);


  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6 shadow-lg h-full flex flex-col">
      <div className="flex items-center mb-4">
        <data.icon className="h-10 w-10 mr-4" />
        <div>
          <h2 className="text-2xl font-bold text-white">{data.name}</h2>
          <p className="text-gray-400 font-mono">{data.symbol}</p>
        </div>
      </div>
      <div className={`mb-6 p-2 -m-2 rounded-lg transition-all duration-500 ease-out ${priceFlash}`}>
        <p className="text-4xl font-bold text-white tracking-tight">{formatCurrency(data.price)}</p>
        <p className={`text-lg font-semibold ${isPositiveChange ? 'text-accent-green' : 'text-accent-red'}`}>
          {isPositiveChange ? '+' : ''}{data.change24h.toFixed(2)}% (24h)
        </p>
      </div>
      <div className="space-y-3 text-sm flex-grow">
        <div className="flex justify-between">
          <span className="text-gray-400">Market Cap</span>
          <span className="font-medium text-white">{formatLargeNumber(data.marketCap)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Volume (24h)</span>
          <span className="font-medium text-white">{formatLargeNumber(data.volume24h)}</span>
        </div>
      </div>

       <div className="mt-6 pt-4 border-t border-dark-border">
          <h4 className="text-sm font-semibold text-gray-400 mb-3 text-center">Performance</h4>
          <div className="flex justify-around text-center">
              <PerformanceMetric label="7D" value={data.change7d} />
              <PerformanceMetric label="30D" value={data.change30d} />
              <PerformanceMetric label="1Y" value={data.change1y} />
          </div>
      </div>
    </div>
  );
};