
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Flashcard from './components/Flashcard';
import Quiz from './components/Quiz';
import { AppMode, Chapter, QuestionType } from './types';
import { CHAPTERS, QUESTIONS } from './constants';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.MENU);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredQuestions = useMemo(() => {
    if (!selectedChapterId) return [];
    const chapterQs = QUESTIONS.filter(q => q.chapterId === selectedChapterId);
    
    if (mode === AppMode.QUIZ) {
      return chapterQs.filter(q => q.options && q.options.length > 0);
    }
    
    return chapterQs;
  }, [selectedChapterId, mode]);

  const selectedChapter = useMemo(() => {
    return CHAPTERS.find(c => c.id === selectedChapterId);
  }, [selectedChapterId]);

  const handleChapterSelect = (chapterId: string, targetMode: AppMode) => {
    setSelectedChapterId(chapterId);
    setMode(targetMode);
    setCurrentIndex(0);
  };

  const handleBack = () => {
    setMode(AppMode.MENU);
    setSelectedChapterId(null);
  };

  const nextItem = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setMode(AppMode.MENU);
      setSelectedChapterId(null);
    }
  };

  const prevItem = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <Header 
        mode={mode} 
        onBack={handleBack} 
        title={selectedChapter?.title || "Satsang Vihar"} 
      />

      <main className="flex-1 overflow-y-auto pb-24">
        {mode === AppMode.MENU && (
          <div className="p-6 space-y-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center space-y-3">
              <h2 className="text-4xl md:text-5xl font-serif-title text-orange-950 font-black">Divine Wisdom</h2>
              <p className="text-orange-900/60 font-semibold tracking-wide uppercase text-sm">Study & Quiz for Bal Satsang Exams</p>
            </div>

            <div className="grid gap-6">
              {CHAPTERS.map((chapter, idx) => (
                <div 
                  key={chapter.id} 
                  style={{ animationDelay: `${idx * 100}ms` }}
                  className={`group rounded-[2.5rem] p-6 glass border-2 border-white shadow-2xl shadow-orange-900/5 transition-all hover:scale-[1.02] active:scale-[0.98] animate-in fade-in slide-in-from-bottom-4 duration-500`}
                >
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl ${chapter.color} flex items-center justify-center shadow-inner`}>
                        <span className="text-orange-900 font-extrabold text-xl">{chapter.id}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{chapter.title}</h3>
                        <p className="text-sm text-gray-500 font-medium">{chapter.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button 
                      onClick={() => handleChapterSelect(chapter.id, AppMode.STUDY)}
                      className="flex-1 bg-white hover:bg-orange-50 text-orange-700 py-4 rounded-3xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 border border-orange-100"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      Study Mode
                    </button>
                    <button 
                      onClick={() => handleChapterSelect(chapter.id, AppMode.QUIZ)}
                      className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-4 rounded-3xl font-bold text-sm shadow-xl shadow-orange-300/50 transition-all flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                      Quick Quiz
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(mode === AppMode.STUDY || mode === AppMode.QUIZ) && filteredQuestions.length > 0 && (
          <div className="flex flex-col items-center p-6 gap-8 max-w-md mx-auto h-full animate-in fade-in zoom-in-95 duration-500">
            {/* Progress Bar */}
            <div className="w-full bg-white/50 p-1 rounded-full border border-white glass shadow-inner mb-2">
              <div 
                className="bg-gradient-to-r from-orange-500 to-red-500 h-2.5 rounded-full transition-all duration-700 ease-out shadow-lg" 
                style={{ width: `${((currentIndex + 1) / filteredQuestions.length) * 100}%` }}
              />
            </div>

            <div className="flex-1 w-full flex items-center justify-center">
              {mode === AppMode.STUDY ? (
                <Flashcard question={filteredQuestions[currentIndex]} />
              ) : (
                <Quiz 
                  question={filteredQuestions[currentIndex]} 
                  onNext={nextItem}
                  isLast={currentIndex === filteredQuestions.length - 1}
                />
              )}
            </div>

            <div className="w-full flex justify-between items-center px-2">
              <div className="glass px-5 py-2 rounded-2xl shadow-sm border-white">
                <span className="text-sm font-black text-orange-900">
                  {currentIndex + 1} <span className="opacity-30 mx-1">/</span> {filteredQuestions.length}
                </span>
              </div>
              
              <div className="flex gap-3">
                {currentIndex > 0 && (
                  <button 
                    onClick={prevItem}
                    className="glass text-orange-700 px-6 py-4 rounded-3xl font-extrabold shadow-md active:scale-95 transition-all border-white"
                  >
                    Previous
                  </button>
                )}
                {mode === AppMode.STUDY && (
                  <button 
                    onClick={nextItem}
                    className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-10 py-4 rounded-3xl font-extrabold shadow-2xl shadow-orange-300/50 active:scale-95 transition-all"
                  >
                    {currentIndex === filteredQuestions.length - 1 ? "Complete" : "Next"}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 pointer-events-none">
        <div className="max-w-md mx-auto text-center glass py-3 rounded-full border-white/50 shadow-2xl shadow-black/5">
          <p className="text-[10px] text-orange-900/40 font-black uppercase tracking-widest pointer-events-auto">
            BAPS Bal Satsang Exams • Jai Swaminarayan
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
