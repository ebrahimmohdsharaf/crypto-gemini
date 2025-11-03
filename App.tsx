import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { CryptoSelector } from './components/CryptoSelector';
import { PriceCard } from './components/PriceCard';
import { AnalysisCard } from './components/AnalysisCard';
import { PriceChart } from './components/PriceChart';
import { CandlestickChart } from './components/CandlestickChart';
import { ChartTypeSelector } from './components/ChartTypeSelector';
import { TimeRangeSelector } from './components/TimeRangeSelector';
import { DailyPredictionCard } from './components/DailyPredictionCard';
import { Disclaimer } from './components/Disclaimer';
import { LoadingSpinner, ErrorIcon } from './components/icons';
import { AlertSystem } from './components/AlertSystem';
import { ToastContainer } from './components/Toast';
import { getAnalysis } from './services/geminiService';
import { calculateRSI } from './utils/technicalAnalysis';
import { CRYPTOCURRENCIES, MOCK_CRYPTO_DATA, TIME_RANGES } from './constants';
import type { Crypto, AnalysisResult, CryptoData, PriceHistoryPoint, ChartType, Analysis, Alert, AlertType, Toast } from './types';

const PROXY_URL = 'https://corsproxy.io/?';
const API_BASE_URL = 'https://api.coingecko.com/api/v3';

const App: React.FC = () => {
  const [selectedCrypto, setSelectedCrypto] = useState<Crypto>(CRYPTOCURRENCIES[0]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState<boolean>(false);
  const [isDataLoading, setIsDataLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [cryptoDataMap, setCryptoDataMap] = useState<{ [key: string]: CryptoData }>({});
  const [chartData, setChartData] = useState<PriceHistoryPoint[]>([]);
  const [chartType, setChartType] = useState<ChartType>('line');
  const [timeRange, setTimeRange] = useState<string>('1M');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Helper to process market data from CoinGecko
  const processMarketData = (data: any[]): { [key: string]: CryptoData } => {
    const newMap: { [key: string]: CryptoData } = {};
    data.forEach((item: any) => {
        const crypto = CRYPTOCURRENCIES.find(c => c.id === item.id);
        if (crypto) {
            const historyFromSparkline = item.sparkline_in_7d?.price.slice(-30).map((price: number, index: number) => {
                const date = new Date();
                date.setDate(date.getDate() - (29 - index));
                return { time: Math.floor(date.getTime() / 1000), close: price };
            }) || MOCK_CRYPTO_DATA[item.id]?.priceHistory || [];

            newMap[item.id] = {
                id: item.id,
                name: crypto.name,
                symbol: item.symbol.toUpperCase(),
                price: item.current_price,
                change24h: item.price_change_percentage_24h,
                change7d: item.price_change_percentage_7d_in_currency,
                change30d: item.price_change_percentage_30d_in_currency,
                change1y: item.price_change_percentage_1y_in_currency,
                marketCap: item.market_cap,
                volume24h: item.total_volume,
                priceHistory: historyFromSparkline,
                icon: crypto.icon,
            };
        }
    });
    return newMap;
  };
  
  // Fetch detailed OHLC data and ensure today's candle exists
  const fetchChartData = useCallback(async (cryptoId: string, days: number | 'max') => {
      setIsChartLoading(true);
      try {
          const ohlcUrl = `${API_BASE_URL}/coins/${cryptoId}/ohlc?vs_currency=usd&days=${days}`;
          const ohlcResponse = await fetch(`${PROXY_URL}${encodeURIComponent(ohlcUrl)}`);
          if (!ohlcResponse.ok) throw new Error(`Failed to fetch OHLC data for ${cryptoId}`);
          const ohlcData = await ohlcResponse.json();
          
          let formattedData: PriceHistoryPoint[] = ohlcData.map((d: number[]) => ({
              time: d[0] / 1000, open: d[1], high: d[2], low: d[3], close: d[4],
          }));

          const currentPriceUrl = `${API_BASE_URL}/simple/price?ids=${cryptoId}&vs_currencies=usd`;
          const currentPriceResponse = await fetch(`${PROXY_URL}${encodeURIComponent(currentPriceUrl)}`);

          if (!currentPriceResponse.ok) throw new Error('Could not fetch current price');
          const currentPriceData = await currentPriceResponse.json();
          const currentPrice = currentPriceData[cryptoId].usd;

          if (formattedData.length > 0) {
              const lastPoint = formattedData[formattedData.length - 1];
              const lastPointDate = new Date(lastPoint.time * 1000);
              const today = new Date();

              const isLastPointToday = lastPointDate.getUTCFullYear() === today.getUTCFullYear() &&
                                     lastPointDate.getUTCMonth() === today.getUTCMonth() &&
                                     lastPointDate.getUTCDate() === today.getUTCDate();

              if (!isLastPointToday) {
                  const todayMidnightUTC = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
                  const newPoint: PriceHistoryPoint = {
                      time: todayMidnightUTC.getTime() / 1000,
                      open: lastPoint.close,
                      high: Math.max(lastPoint.close, currentPrice),
                      low: Math.min(lastPoint.close, currentPrice),
                      close: currentPrice,
                  };
                  formattedData.push(newPoint);
              } else {
                  lastPoint.close = currentPrice;
                  lastPoint.high = Math.max(lastPoint.high || currentPrice, currentPrice);
                  lastPoint.low = Math.min(lastPoint.low || currentPrice, currentPrice);
              }
          }
          const dataWithRsi = calculateRSI(formattedData);
          setChartData(dataWithRsi);
      } catch (err) {
          console.error(err);
          const mock = MOCK_CRYPTO_DATA[cryptoId]?.priceHistory || [];
          setChartData(calculateRSI(mock));
          setError("Could not load chart data. Displaying mock data.");
      } finally {
          setIsChartLoading(false);
      }
  }, []);

  // Fetch summary market data for all cryptos
  const fetchMarketData = useCallback(async () => {
    try {
      const ids = CRYPTOCURRENCIES.map(c => c.id).join(',');
      const marketDataUrl = `${API_BASE_URL}/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&per_page=10&page=1&sparkline=true&price_change_percentage=24h,7d,30d,1y`;
      const response = await fetch(`${PROXY_URL}${encodeURIComponent(marketDataUrl)}`);
      if (!response.ok) throw new Error('Failed to fetch data from CoinGecko API');
      const data = await response.json();
      const newMap = processMarketData(data);
      setCryptoDataMap(newMap);
      return newMap;
    } catch (err) {
      console.error(err);
      if (Object.keys(cryptoDataMap).length === 0) {
        const newMap = processMarketData(Object.values(MOCK_CRYPTO_DATA).map(d => ({
            id: d.id, symbol: d.symbol, current_price: d.price, price_change_percentage_24h: d.change24h,
            price_change_percentage_7d_in_currency: d.change7d,
            price_change_percentage_30d_in_currency: d.change30d,
            price_change_percentage_1y_in_currency: d.change1y,
            market_cap: d.marketCap, total_volume: d.volume24h, sparkline_in_7d: { price: d.priceHistory.map(p => p.close) }
        })));
        setCryptoDataMap(newMap);
        setError("Could not fetch live data. Displaying cached data.");
        return newMap;
      }
      return cryptoDataMap;
    }
  }, [cryptoDataMap]);

  // Initial data load
  useEffect(() => {
    const initialLoad = async () => {
        setIsDataLoading(true);
        await fetchMarketData();
        const initialDays = TIME_RANGES.find(r => r.label === timeRange)!.days;
        await fetchChartData(selectedCrypto.id, initialDays);
        setIsDataLoading(false);
    };
    initialLoad();
  }, []); // Eslint-disable-line react-hooks/exhaustive-deps - this should run only once

  // Fetch new chart data when selected crypto or time range changes
  useEffect(() => {
      if (!isDataLoading) {
          const days = TIME_RANGES.find(r => r.label === timeRange)!.days;
          fetchChartData(selectedCrypto.id, days);
      }
  }, [selectedCrypto, timeRange, isDataLoading, fetchChartData]);
  
  const addToast = useCallback((message: string, type: Toast['type'] = 'info') => {
    const newToast = { id: Date.now(), message, type };
    setToasts(prevToasts => [...prevToasts, newToast]);
  }, []);

  // Periodic data refresh for live updates
  useEffect(() => {
    const interval = setInterval(async () => {
      const newMap = await fetchMarketData();
      const currentCryptoId = selectedCrypto.id;

      if (newMap[currentCryptoId]) {
        const newPrice = newMap[currentCryptoId].price;
        
        setChartData(currentChartData => {
            if (currentChartData.length === 0) return [];
            const updatedChartData = [...currentChartData];
            let lastPoint = { ...updatedChartData[updatedChartData.length - 1] };
            
            const lastPointDate = new Date(lastPoint.time * 1000);
            const today = new Date();
            const isLastPointToday = lastPointDate.getUTCFullYear() === today.getUTCFullYear() &&
                                     lastPointDate.getUTCMonth() === today.getUTCMonth() &&
                                     lastPointDate.getUTCDate() === today.getUTCDate();
  
            if (isLastPointToday) {
              lastPoint.close = newPrice;
              lastPoint.high = Math.max(lastPoint.high || newPrice, newPrice);
              lastPoint.low = Math.min(lastPoint.low || newPrice, newPrice);
              updatedChartData[updatedChartData.length - 1] = lastPoint;
            } else {
              const todayMidnightUTC = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
              const newTodayPoint: PriceHistoryPoint = {
                time: todayMidnightUTC.getTime() / 1000,
                open: lastPoint.close,
                high: newPrice,
                low: newPrice,
                close: newPrice,
              };
              updatedChartData.push(newTodayPoint);
            }
            
            const finalChartData = calculateRSI(updatedChartData);

            // Alert Checking Logic
            const latestRsi = finalChartData[finalChartData.length - 1]?.rsi;
            const activeAlertsForCrypto = alerts.filter(a => a.cryptoId === currentCryptoId);
            const triggeredAlerts: number[] = [];

            activeAlertsForCrypto.forEach(alert => {
              let triggered = false;
              if (alert.type === 'price_above' && newPrice > alert.value) {
                addToast(`${selectedCrypto.symbol} is now above $${alert.value.toLocaleString()}`, 'info');
                triggered = true;
              } else if (alert.type === 'price_below' && newPrice < alert.value) {
                addToast(`${selectedCrypto.symbol} is now below $${alert.value.toLocaleString()}`, 'error');
                triggered = true;
              } else if (latestRsi !== undefined) {
                if (alert.type === 'rsi_above' && latestRsi > alert.value) {
                  addToast(`${selectedCrypto.symbol} RSI is now above ${alert.value}`, 'info');
                  triggered = true;
                } else if (alert.type === 'rsi_below' && latestRsi < alert.value) {
                  addToast(`${selectedCrypto.symbol} RSI is now below ${alert.value}`, 'info');
                  triggered = true;
                }
              }
              if (triggered) {
                triggeredAlerts.push(alert.id);
              }
            });

            if (triggeredAlerts.length > 0) {
              setAlerts(prev => prev.filter(a => !triggeredAlerts.includes(a.id)));
            }

            return finalChartData;
        });
      }
    }, 10000); // Refresh every 10 seconds

    return () => clearInterval(interval);
  }, [fetchMarketData, selectedCrypto, alerts, addToast]);


  const cryptoData = useMemo(() => cryptoDataMap[selectedCrypto.id], [selectedCrypto, cryptoDataMap]);

  const handleAnalysis = useCallback(async () => {
    setIsLoadingAnalysis(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await getAnalysis(selectedCrypto.name);
      setAnalysis(result);
    } catch (err) {
      setError('Failed to get analysis. Please try again.');
      console.error(err);
    } finally {
      setIsLoadingAnalysis(false);
    }
  }, [selectedCrypto]);

  const removeToast = useCallback((id: number) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  }, []);

  const handleSetAlert = useCallback((type: AlertType, value: number) => {
    const newAlert: Alert = {
      id: Date.now(),
      cryptoId: selectedCrypto.id,
      type,
      value,
    };
    setAlerts(prevAlerts => [...prevAlerts, newAlert]);
    addToast(`Alert set for ${selectedCrypto.symbol}`, 'success');
  }, [selectedCrypto, addToast]);

  const handleDeleteAlert = useCallback((id: number) => {
    setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== id));
  }, []);

  const activeAlertsForSelectedCrypto = useMemo(() => alerts.filter(a => a.cryptoId === selectedCrypto.id), [alerts, selectedCrypto]);


  if (isDataLoading) {
    return (
        <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center text-white">
            <LoadingSpinner />
            <p className="mt-4 text-lg text-gray-400">Fetching Live Market Data...</p>
        </div>
    );
  }

  if (!cryptoData) {
     return (
        <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center text-white">
            <ErrorIcon />
            <p className="mt-4 text-lg text-red-400">Could not load data for the selected cryptocurrency.</p>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg font-sans p-4 sm:p-6 lg:p-8">
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Crypto AI <span className="text-blue-400">Analyst</span>
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            AI-powered insights backed by live market data
          </p>
        </header>

        <main className="flex flex-col gap-8">
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex-1">
                <CryptoSelector
                  selected={selectedCrypto}
                  onSelect={(crypto) => {
                    setAnalysis(null);
                    setError(null);
                    setSelectedCrypto(crypto);
                  }}
                />
              </div>
              <div className="flex-shrink-0">
                <button
                  onClick={handleAnalysis}
                  disabled={isLoadingAnalysis}
                  className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                >
                  {isLoadingAnalysis ? ( <> <LoadingSpinner /> Analyzing... </> ) : ( 'Generate AI Analysis' )}
                </button>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 flex flex-col gap-8">
               <PriceCard data={cryptoData} />
               <DailyPredictionCard cryptoName={selectedCrypto.name} />
               <AlertSystem
                  cryptoSymbol={selectedCrypto.symbol}
                  activeAlerts={activeAlertsForSelectedCrypto}
                  onSetAlert={handleSetAlert}
                  onDeleteAlert={handleDeleteAlert}
               />
               <Disclaimer />
            </div>
            <div className="lg:col-span-2 flex flex-col gap-8">
                <div className="bg-dark-card border border-dark-border rounded-xl p-4 shadow-lg">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 px-2 gap-4">
                        <h3 className="text-lg font-semibold text-white">Price & RSI Analysis</h3>
                        <div className="flex items-center gap-2">
                            <TimeRangeSelector selected={timeRange} onSelect={setTimeRange} />
                            <ChartTypeSelector selected={chartType} onSelect={setChartType} />
                        </div>
                    </div>
                    <div className="h-96 w-full">
                        {isChartLoading ? (
                            <div className="flex items-center justify-center h-full">
                                <LoadingSpinner />
                            </div>
                        ) : chartType === 'line' ? (
                            <PriceChart data={chartData} />
                        ) : (
                            <CandlestickChart data={chartData} />
                        )}
                    </div>
                </div>

              {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg flex items-center gap-3">
                  <ErrorIcon /> <span className="font-medium">{error}</span>
                </div>
              )}
              
              {isLoadingAnalysis && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
                      <div className="bg-dark-card border border-dark-border rounded-xl p-6 h-64"></div>
                      <div className="bg-dark-card border border-dark-border rounded-xl p-6 h-64"></div>
                  </div>
              )}

              {!isLoadingAnalysis && analysis && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <AnalysisCard title="Short-Term Analysis" analysis={analysis.shortTerm} />
                  <AnalysisCard title="Long-Term Analysis" analysis={analysis.longTerm} />
                </div>
              )}

               {!isLoadingAnalysis && !analysis && !error && (
                <div className="flex flex-col items-center justify-center bg-dark-card border border-dark-border rounded-xl p-10 h-full min-h-[300px] text-center">
                    <svg xmlns="http://www.w.org/2000/svg" className="h-16 w-16 text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <h3 className="text-xl font-semibold text-white">Ready for Analysis</h3>
                    <p className="text-gray-400 mt-2">Select a cryptocurrency and click "Generate AI Analysis" to get started.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;