import React, { useState } from 'react';

interface MatchFormProps {
  onSubmit: (birthDate: string, description: string) => void;
  isLoading: boolean;
}

export const MatchForm: React.FC<MatchFormProps> = ({ onSubmit, isLoading }) => {
  const [birthDate, setBirthDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (birthDate && description) {
      onSubmit(birthDate, description);
    }
  };

  return (
    <div className="w-full max-w-xl bg-white rounded-[30px] p-6 shadow-xl z-10 relative mx-4 animate-card-bounce" style={{ animationDelay: '0.6s' }}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ceritakan dirimu sendiri..."
            className="w-full p-4 text-gray-700 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none h-24 placeholder-gray-400 italic text-sm md:text-base transition-shadow duration-200"
            required
            disabled={isLoading}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-3 items-center">
          <div className="flex-1 w-full">
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full p-2.5 px-6 border border-pink-200 text-pink-500 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300 text-center uppercase text-sm font-bold tracking-wide transition-shadow duration-200"
              required
              disabled={isLoading}
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full md:w-auto px-6 py-2.5 bg-[#F53D7E] hover:bg-[#d62d68] text-white rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:hover:scale-100 shadow-md whitespace-nowrap text-sm md:text-base"
          >
            {isLoading ? 'Mencari...' : 'Cari Jodoh'}
          </button>
        </div>
      </form>
    </div>
  );
};