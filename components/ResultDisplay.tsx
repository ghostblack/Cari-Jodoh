import React, { useState } from 'react';
import { MatchResult } from '../types';

interface ResultDisplayProps {
  result: MatchResult;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState(0);

  // Ensure we have matches to display, default to empty array if undefined to prevent crash
  const matches = result.matches || [];
  const activeMatch = matches[activeTab];

  return (
    <div className="w-full max-w-3xl flex flex-col gap-6 z-10 relative px-4">
      
      {/* Rank Tabs */}
      <div className="flex justify-center gap-2 mb-2 animate-fade-in-up">
        {matches.map((match, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`
              px-6 py-2 rounded-full font-bold text-sm md:text-base transition-all duration-300 shadow-sm
              ${activeTab === index 
                ? 'bg-white text-[#F53D7E] scale-105 shadow-lg border-2 border-transparent' 
                : 'bg-white/30 text-white hover:bg-white/50 border-2 border-transparent hover:border-white/50'}
            `}
          >
            Rank {match.rank}
          </button>
        ))}
      </div>

      {activeMatch && (
        <>
          {/* Title Card */}
          <div key={`title-${activeTab}`} className="bg-white rounded-[30px] p-8 shadow-xl text-left animate-fade-in-up transition-all duration-500">
            <div className="flex justify-between items-start mb-2">
              <p className="text-gray-500 italic text-sm">Jodoh Kamu (Rank {activeMatch.rank})</p>
              <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs font-bold">
                {activeMatch.compatibilityScore} Cocok
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              {activeMatch.matchTitle}
            </h2>
          </div>

          {/* Description Card */}
          <div key={`desc-${activeTab}`} className="bg-white rounded-[30px] p-8 shadow-xl flex flex-col items-start gap-6 animate-fade-in-up delay-100 transition-all duration-500">
            <p className="text-lg md:text-xl font-medium text-gray-800 leading-relaxed">
              {activeMatch.analysis}
            </p>
            
            <button
              onClick={onReset}
              className="px-8 py-3 bg-[#F53D7E] hover:bg-[#d62d68] text-white rounded-full font-bold transition-all transform hover:scale-105 shadow-md text-sm mt-2"
            >
              Cari Lagi
            </button>
          </div>
        </>
      )}
      
    </div>
  );
};