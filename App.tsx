import React, { useState } from 'react';
import { MatchForm } from './components/MatchForm';
import { ResultDisplay } from './components/ResultDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { findSoulmate } from './services/geminiService';
import { MatchResult } from './types';

const App: React.FC = () => {
  const [result, setResult] = useState<MatchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (birthDate: string, description: string) => {
    setLoading(true);
    setError(null);
    try {
      const matchData = await findSoulmate(birthDate, description);
      setResult(matchData);
    } catch (err) {
      setError("Maaf, bintang-bintang sedang tertutup awan. Coba lagi nanti ya!");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FBAAC6] relative overflow-hidden flex flex-col items-center py-8 px-4 font-[Poppins]">
      
      {/* Background Decorative Rotating Circle */}
      {/* Container specifically positioned for the "Hill" effect */}
      <div className="fixed -bottom-[175vw] md:-bottom-[135vw] left-1/2 -translate-x-1/2 w-[200vw] h-[200vw] md:w-[160vw] md:h-[160vw] z-0 pointer-events-none transition-transform duration-[2s] ease-out">
        {/* Rotating Inner Circle with visual texture */}
        <div className="w-full h-full rounded-full relative animate-[spin_30s_linear_infinite] shadow-[0_-15px_80px_rgba(255,255,255,0.6)]">
            {/* Base Conic Gradient to make rotation obvious */}
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,_#F33A7C,_#ff5c96,_#F33A7C,_#ff8fa3,_#F33A7C)] opacity-90"></div>
            
            {/* 3D-like Blobs/Spots inside to enhance rotation effect */}
            <div className="absolute top-[10%] left-[50%] w-[30%] h-[30%] bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[20%] right-[20%] w-[25%] h-[25%] bg-[#ce2560]/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-[30%] left-[20%] w-[20%] h-[20%] bg-pink-300/20 rounded-full blur-xl"></div>
        </div>
      </div>

      {/* Header Section */}
      <div className="relative z-10 text-center mb-6 md:mb-8 max-w-5xl mt-8 w-full">
        <div className="inline-block px-6 py-2 bg-white/20 backdrop-blur-md rounded-full mb-6 border border-white/30 shadow-sm animate-text-bounce">
           <span className="text-white font-bold flex items-center gap-2 tracking-wide text-sm md:text-base">
             ❤️ AI Jodohmu
           </span>
        </div>
        
        {!result ? (
          <>
            <h1 className="font-extrabold text-5xl md:text-7xl text-white mb-4 leading-tight drop-shadow-md tracking-tight w-full animate-text-bounce" style={{ animationDelay: '0.2s' }}>
              Temukan Jodohmu Sekarang
            </h1>
            <p className="text-white text-lg md:text-xl font-medium opacity-95 leading-relaxed drop-shadow-sm max-w-2xl mx-auto animate-text-bounce" style={{ animationDelay: '0.4s' }}>
              Siapa sih jodohmu? Yuk cari tau dengan memasukan tanggal lahir dan ceritakan dikit dirimu
            </p>
          </>
        ) : (
          <>
            <h1 className="font-extrabold text-5xl md:text-7xl text-white mb-4 leading-tight drop-shadow-md tracking-tight w-full animate-text-bounce">
              Jodohmu Ditemukan
            </h1>
            <p className="text-white text-lg md:text-xl font-medium opacity-95 leading-relaxed drop-shadow-sm max-w-2xl mx-auto animate-text-bounce" style={{ animationDelay: '0.2s' }}>
              Baca dan temukan jodohmu di dunia nyata
            </p>
          </>
        )}
      </div>

      {/* Content Section */}
      <main className="w-full flex justify-center items-start z-10 min-h-[300px] mb-20 relative">
        {loading ? (
          <div className="mt-6">
            <LoadingSpinner />
          </div>
        ) : error ? (
           <div className="bg-white p-8 rounded-[30px] shadow-xl text-center max-w-md animate-card-bounce mt-4">
             <p className="text-[#F53D7E] font-bold mb-4 text-xl">Oups!</p>
             <p className="text-gray-600 mb-6">{error}</p>
             <button onClick={() => setError(null)} className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-semibold text-gray-600 transition-colors">Coba lagi</button>
           </div>
        ) : result ? (
          <ResultDisplay result={result} onReset={handleReset} />
        ) : (
          <div className="mt-2 w-full flex justify-center">
             <MatchForm onSubmit={handleSearch} isLoading={loading} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 w-full text-center text-white/80 text-sm z-10 font-medium drop-shadow-sm animate-fade-in-up" style={{ animationDelay: '1s' }}>
        Powered by Gemini AI
      </footer>
    </div>
  );
};

export default App;