
import React from 'react';
import type { Analysis } from '../types';

interface AnalysisCardProps {
  title: string;
  analysis: Analysis;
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


export const AnalysisCard: React.FC<AnalysisCardProps> = ({ title, analysis }) => {
  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6 shadow-lg flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <SuggestionBadge suggestion={analysis.suggestion} />
      </div>
      <p className="text-gray-300 leading-relaxed flex-grow">
        {analysis.reasoning}
      </p>
    </div>
  );
};
