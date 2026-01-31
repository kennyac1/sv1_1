
import React, { useState } from 'react';
import { Question } from '../types';

interface FlashcardProps {
  question: Question;
}

const Flashcard: React.FC<FlashcardProps> = ({ question }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="card-container w-full max-w-sm aspect-[4/5] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`card-inner w-full h-full relative ${isFlipped ? 'card-flipped' : ''}`}>
        {/* Front */}
        <div className="card-front absolute inset-0 w-full h-full bg-white shadow-2xl shadow-orange-900/10 border-4 border-white flex flex-col p-10 items-center justify-center text-center">
          <div className="mb-8 w-20 h-20 bg-orange-50 rounded-[2rem] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
             <svg className="w-10 h-10 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-gray-900 leading-[1.2] tracking-tight mb-4">
            {question.question}
          </h2>
          <div className="mt-8 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-orange-100"></span>
            <p className="text-[10px] text-orange-300 font-black uppercase tracking-[0.3em]">
              Tap to Reveal
            </p>
            <span className="w-8 h-[2px] bg-orange-100"></span>
          </div>
        </div>

        {/* Back */}
        <div className="card-back absolute inset-0 w-full h-full bg-gradient-to-br from-orange-600 via-orange-500 to-red-600 shadow-2xl shadow-orange-500/30 flex flex-col p-10 text-white">
          <div className="flex-1 flex flex-col justify-center text-center">
            <div className="inline-block mx-auto px-4 py-1.5 rounded-full bg-white/20 mb-8 border border-white/20">
              <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Divine Answer</span>
            </div>
            <p className="text-3xl font-bold leading-relaxed tracking-tight">
              {question.answer}
            </p>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/10 text-center">
            <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em]">
              Tap to flip back
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
