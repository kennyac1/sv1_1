
import React, { useState } from 'react';
import { Question } from '../types';

interface QuizProps {
  question: Question;
  onNext: () => void;
  isLast: boolean;
}

const Quiz: React.FC<QuizProps> = ({ question, onNext, isLast }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleSelect = (option: string) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(option);
    const correct = option.trim().toLowerCase() === question.answer.trim().toLowerCase() || 
                    question.answer.toLowerCase().includes(option.toLowerCase());
    setIsCorrect(correct);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsCorrect(null);
    onNext();
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="bg-white rounded-[3rem] p-8 shadow-2xl shadow-orange-900/5 border-4 border-white">
        <div className="mb-4 inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[10px] font-black uppercase tracking-widest">
          Question
        </div>
        <h3 className="text-2xl font-black text-gray-900 mb-8 leading-tight tracking-tight">
          {question.question}
        </h3>

        <div className="space-y-4">
          {(question.options || []).map((option) => {
            const isSelected = selectedOption === option;
            const showSuccess = isSelected && isCorrect === true;
            const showError = isSelected && isCorrect === false;

            return (
              <button
                key={option}
                disabled={selectedOption !== null}
                onClick={() => handleSelect(option)}
                className={`w-full p-5 rounded-[1.5rem] text-left font-bold transition-all flex items-center justify-between border-2 ${
                  isSelected 
                    ? (isCorrect ? 'bg-green-50 border-green-500 text-green-700 scale-[1.02] shadow-xl shadow-green-200' : 'bg-red-50 border-red-500 text-red-700 scale-[1.02] shadow-xl shadow-red-200')
                    : 'bg-gray-50 border-transparent hover:bg-orange-50 hover:border-orange-100 text-gray-700 active:scale-[0.98]'
                }`}
              >
                <span className="flex-1 mr-4">{option}</span>
                {showSuccess && (
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                {showError && (
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedOption && (
        <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-[2.5rem] p-8 text-white animate-in fade-in slide-in-from-bottom-6 duration-500 shadow-2xl shadow-orange-500/40 border border-white/20">
          <div className="flex items-start gap-5 mb-8">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shrink-0 border border-white/30 backdrop-blur-md">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="font-black text-xl mb-1">{isCorrect ? "Brilliant!" : "Wisdom Insight"}</p>
              <p className="text-orange-50 leading-relaxed font-semibold">
                {question.answer}
              </p>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="w-full py-5 bg-white text-orange-600 font-black rounded-3xl shadow-2xl shadow-black/10 active:scale-[0.97] transition-all hover:shadow-xl uppercase tracking-widest text-sm"
          >
            {isLast ? "Finish & Review" : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
