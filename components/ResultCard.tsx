import React from 'react';
import { TrustAnalysisResult } from '../types';
import { ShieldCheckIcon, ExclamationIcon } from './Icons';

interface ResultCardProps {
  data: TrustAnalysisResult;
  productName: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ data, productName }) => {
  // Determine color based on score
  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 5) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const scoreColorClass = getScoreColor(data.trust_score);
  const isHighTrust = data.trust_score >= 7;

  return (
    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-fade-in-up">
      <div className="p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          
          {/* Score Badge */}
          <div className={`flex flex-col items-center justify-center w-32 h-32 rounded-full border-4 ${scoreColorClass} shrink-0`}>
            <span className="text-4xl font-extrabold">{data.trust_score}</span>
            <span className="text-xs uppercase font-semibold tracking-wide mt-1 opacity-80">Trust Score</span>
          </div>

          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Verdict for <span className="text-blue-600">"{productName}"</span>
            </h2>
            
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
               {isHighTrust ? (
                 <div className="flex items-center text-green-700 font-medium text-sm bg-green-100 px-3 py-1 rounded-full">
                    <ShieldCheckIcon />
                    <span className="ml-1">Generally Recommended</span>
                 </div>
               ) : (
                 <div className="flex items-center text-yellow-700 font-medium text-sm bg-yellow-100 px-3 py-1 rounded-full">
                    <ExclamationIcon />
                    <span className="ml-1">Proceed with Caution</span>
                 </div>
               )}
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              {data.summary}
            </p>
          </div>
        </div>
      </div>
      
      {/* Decorative Footer */}
      <div className={`h-2 w-full ${isHighTrust ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
    </div>
  );
};

export default ResultCard;