import React, { useState } from 'react';
import type { Alert, AlertType } from '../types';
import { BellIcon, TrashIcon } from './icons';

interface AlertSystemProps {
    cryptoSymbol: string;
    activeAlerts: Alert[];
    onSetAlert: (type: AlertType, value: number) => void;
    onDeleteAlert: (id: number) => void;
}

const alertTypeLabels: Record<AlertType, string> = {
    price_above: 'Price >',
    price_below: 'Price <',
    rsi_above: 'RSI >',
    rsi_below: 'RSI <',
};

export const AlertSystem: React.FC<AlertSystemProps> = ({ cryptoSymbol, activeAlerts, onSetAlert, onDeleteAlert }) => {
    const [alertType, setAlertType] = useState<AlertType>('price_above');
    const [value, setValue] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numericValue = parseFloat(value);
        if (!isNaN(numericValue) && numericValue >= 0) {
            onSetAlert(alertType, numericValue);
            setValue('');
        }
    };
    
    const isPriceAlert = alertType.includes('price');

    return (
        <div className="bg-dark-card border border-dark-border rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <BellIcon className="h-5 w-5" />
                Real-Time Alerts
            </h3>
            
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-4">
                <select 
                    value={alertType}
                    onChange={(e) => setAlertType(e.target.value as AlertType)}
                    className="flex-shrink-0 bg-dark-bg border border-dark-border rounded-md px-2 py-2 text-sm text-gray-200 focus:ring-blue-500 focus:border-blue-500"
                >
                    {Object.entries(alertTypeLabels).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                    ))}
                </select>
                <div className="relative flex-grow">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">
                    {isPriceAlert ? '$' : ''}
                  </span>
                  <input
                      type="number"
                      step="any"
                      min="0"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      placeholder={isPriceAlert ? "e.g., 69000" : "e.g., 70"}
                      className={`w-full bg-dark-bg border border-dark-border rounded-md py-2 pr-3 text-sm text-gray-200 focus:ring-blue-500 focus:border-blue-500 ${isPriceAlert ? 'pl-7' : 'pl-3'}`}
                      required
                  />
                </div>
                <button
                    type="submit"
                    className="flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors"
                >
                    Set
                </button>
            </form>

            <div className="space-y-2">
                <h4 className="text-sm font-semibold text-gray-400 border-b border-dark-border pb-1 mb-2">
                    Active Alerts for {cryptoSymbol}
                </h4>
                {activeAlerts.length > 0 ? (
                    activeAlerts.map(alert => (
                        <div key={alert.id} className="flex justify-between items-center bg-dark-bg/50 p-2 rounded-md text-sm">
                            <span className="text-gray-300">
                                {alertTypeLabels[alert.type]}{' '}
                                <span className="font-bold text-white">
                                    {alert.type.includes('price') ? `$${alert.value.toLocaleString()}` : alert.value}
                                </span>
                            </span>
                             <button onClick={() => onDeleteAlert(alert.id)} className="text-gray-500 hover:text-red-500 transition-colors">
                                <TrashIcon className="h-4 w-4" />
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-sm text-center py-2">No active alerts.</p>
                )}
            </div>
        </div>
    );
};
