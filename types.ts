// Fix: Import React to resolve the 'Cannot find namespace React' error.
import React from 'react';

export interface Crypto {
  id: string;
  name: string;
  symbol: string;
  icon: React.FC<{ className?: string }>;
}

export interface PriceHistoryPoint {
    time: number; // UNIX timestamp
    close: number;
    open?: number;
    high?: number;
    low?: number;
    rsi?: number;
}

export interface CryptoData {
    id:string;
    name: string;
    symbol: string;
    price: number;
    change24h: number;
    change7d?: number;
    change30d?: number;
    change1y?: number;
    marketCap: number;
    volume24h: number;
    priceHistory: PriceHistoryPoint[];
    icon: React.FC<{ className?: string }>;
}

export type Suggestion = 'BUY' | 'SELL' | 'HOLD';

export interface Analysis {
  suggestion: Suggestion;
  reasoning: string;
}

export interface AnalysisResult {
  shortTerm: Analysis;
  longTerm: Analysis;
}

export type ChartType = 'line' | 'candlestick';

export type AlertType = 'price_above' | 'price_below' | 'rsi_above' | 'rsi_below';

export interface Alert {
  id: number;
  cryptoId: string;
  type: AlertType;
  value: number;
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}