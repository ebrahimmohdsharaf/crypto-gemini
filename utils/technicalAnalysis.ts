import type { PriceHistoryPoint } from '../types';

export const calculateRSI = (priceHistory: PriceHistoryPoint[], period = 14): PriceHistoryPoint[] => {
    if (priceHistory.length < period) return priceHistory;

    const prices = priceHistory.map(p => p.close);
    const rsiValues: (number | undefined)[] = new Array(prices.length).fill(undefined);

    let gains = 0;
    let losses = 0;

    // Initial average gain/loss
    for (let i = 1; i <= period; i++) {
        const change = prices[i] - prices[i - 1];
        if (change > 0) {
            gains += change;
        } else {
            losses -= change;
        }
    }

    let avgGain = gains / period;
    let avgLoss = losses / period;

    let rs = avgLoss === 0 ? Infinity : avgGain / avgLoss;
    rsiValues[period] = 100 - (100 / (1 + rs));

    // Subsequent RSI values
    for (let i = period + 1; i < prices.length; i++) {
        const change = prices[i] - prices[i - 1];
        let currentGain = 0;
        let currentLoss = 0;

        if (change > 0) {
            currentGain = change;
        } else {
            currentLoss = -change;
        }

        avgGain = (avgGain * (period - 1) + currentGain) / period;
        avgLoss = (avgLoss * (period - 1) + currentLoss) / period;

        rs = avgLoss === 0 ? Infinity : avgGain / avgLoss;
        rsiValues[i] = 100 - (100 / (1 + rs));
    }
    
    return priceHistory.map((point, index) => ({
        ...point,
        rsi: rsiValues[index],
    }));
};