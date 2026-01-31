
import React from 'react';
import { AppMode } from '../types';

interface HeaderProps {
  mode: AppMode;
  onBack: () => void;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ mode, onBack, title }) => {
  return (
    <header className="sticky top-0 z-50 glass border-b border-white/50 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {mode !== AppMode.MENU && (
          <button 
            onClick={onBack}
            className="w-12 h-12 flex items-center justify-center bg-white/50 rounded-2xl hover:bg-white transition-all shadow-sm border border-white"
          >
            <svg className="w-6 h-6 text-orange-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        <div>
          <h1 className="text-2xl font-black text-orange-950 leading-none tracking-tight">
            {mode === AppMode.MENU ? "Satsang Vihar" : title}
          </h1>
          <p className="text-[10px] text-orange-600 font-black tracking-[0.2em] uppercase mt-1 opacity-70">
            {mode === AppMode.MENU ? "Education Portal" : mode.toLowerCase()}
          </p>
        </div>
      </div>
      
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-tr from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-400/30 transform rotate-12 transition-transform hover:rotate-0">
          <span className="text-white font-black text-xs">BAPS</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
