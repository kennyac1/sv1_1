
import React from 'react';

interface IllustrationProps {
  type?: string;
  className?: string;
}

const Illustration: React.FC<IllustrationProps> = ({ type, className = "" }) => {
  return (
    <div className={`border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden ${className}`}>
      <div className="relative w-24 h-24 opacity-40">
        {/* Simplified stick figure placeholder */}
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-black fill-none stroke-2">
          {/* Head */}
          <circle cx="50" cy="20" r="10" />
          {/* Body */}
          <line x1="50" y1="30" x2="50" y2="60" />
          {/* Arms */}
          <line x1="30" y1="45" x2="70" y2="45" />
          {/* Legs */}
          <line x1="50" y1="60" x2="35" y2="85" />
          <line x1="50" y1="60" x2="65" y2="85" />
          {/* Decorative element based on type */}
          {type === 'books' && (
            <rect x="75" y="10" width="15" height="20" rx="2" />
          )}
          {type === 'arti' && (
            <circle cx="80" cy="40" r="5" className="fill-orange-400 stroke-none" />
          )}
        </svg>
      </div>
      <span className="absolute bottom-2 text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
        {type ? `${type} Illustration` : 'Illustration Placeholder'}
      </span>
    </div>
  );
};

export default Illustration;
