import React, { useState, useCallback, useEffect } from 'react';
import { getDailyPrediction } from '../services/geminiService';
import type { Analysis } from '../types';
import { LoadingSpinner, ErrorIcon } from './icons';

interface DailyPredictionCardProps {
    cryptoName: string;
}

const SuggestionBadge: React.FC<{ suggestion: Analysis['suggestion'] }> = ({ suggestion }) => {
  const baseClasses = "px-3 py-1 text-sm font-bold rounded-full inline-block";
  const styles = {
    BUY: "bg-accent-green/20 text-accent-green",
    SELL: "bg-accent-red/20 text-accent-red",
    HOLD: "bg-accent-yellow/20 text-accent-yellow",
  };
  return <span className={`${baseClasses} ${styles[suggestion]}`}>{suggestion}</span>;
};


export const DailyPredictionCard: React.FC<DailyPredictionCardProps> = ({ cryptoName }) => {
    const [prediction, setPrediction] = useState<Analysis | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setPrediction(null);
        setError(null);
        setIsLoading(false);
    }, [cryptoName]);

    const handleGenerate = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setPrediction(null);
        try {
            const result = await getDailyPrediction(cryptoName);
            setPrediction(result);
        } catch (err) {
            setError('Failed to get prediction.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [cryptoName]);

    return (
        <div className="bg-dark-card border border-dark-border rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-white mb-3">24-Hour AI Forecast</h3>
            
            {!prediction && !isLoading && !error && (
                <div className="text-center">
                    <p className="text-gray-400 text-sm mb-4">Get an AI-powered trading suggestion for the next 24 hours.</p>
                    <button
                        onClick={handleGenerate}
                        className="w-full flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Generate Forecast
                    </button>
                </div>
            )}

            {isLoading && (
                <div className="flex items-center justify-center gap-2 text-gray-400">
                    <LoadingSpinner />
                    <span>Generating forecast...</span>
                </div>
            )}

            {error && (
                 <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg flex items-center gap-2 text-sm">
                  <ErrorIcon /> <span className="font-medium">{error}</span>
                </div>
            )}

            {prediction && (
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <p className="text-gray-300">Suggestion:</p>
                        <SuggestionBadge suggestion={prediction.suggestion} />
                    </div>
                    <p className="text-gray-400 text-sm italic">"{prediction.reasoning}"</p>
                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className="w-full text-sm mt-2 flex items-center justify-center gap-2 bg-gray-700/50 hover:bg-gray-600/50 disabled:opacity-50 text-gray-300 font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                         {isLoading ? <><LoadingSpinner/> Regenerating...</> : 'Regenerate'}
                    </button>
                </div>
            )}
        </div>
    );
};
