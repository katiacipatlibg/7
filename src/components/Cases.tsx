import { useState } from 'react';
import { caseStudies } from '../data';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, BookOpen } from 'lucide-react';

export default function Cases() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentCase = caseStudies[currentIndex];

  const handleOptionSelect = (option: string) => {
    if (showResult) return;
    setSelectedOption(option);
    setShowResult(true);
    
    const isCorrect = option.startsWith(currentCase.correctAnswer);
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < caseStudies.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  const restartCases = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="bg-white rounded-3xl shadow-xl border-4 border-blue-500 p-8 text-center max-w-2xl mx-auto relative overflow-hidden">
        <div className="absolute top-[-20px] left-[-20px] text-8xl opacity-10">🕸️</div>
        <h2 className="text-3xl font-black text-blue-700 mb-4 uppercase tracking-wider">¡Misión Cumplida!</h2>
        <div className="text-6xl font-black text-red-600 mb-6 drop-shadow-md">
          {score} / {caseStudies.length}
        </div>
        <p className="text-xl text-slate-700 mb-8 font-medium">
          Has analizado todas las situaciones prácticas como un verdadero héroe.
        </p>
        <button
          onClick={restartCases}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition-all hover:scale-105 shadow-lg"
        >
          <RotateCcw className="w-5 h-5" />
          Repasar Casos
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-black text-blue-700 flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          Casos de Estudio <span>🦸‍♂️</span>
        </h2>
        <span className="bg-red-100 text-red-800 font-black px-4 py-1 rounded-full border-2 border-red-200 shadow-sm">
          Caso {currentIndex + 1} de {caseStudies.length}
        </span>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border-2 border-slate-200 overflow-hidden mb-6 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10"></div>
        <div className="bg-blue-600 p-6 border-b-4 border-red-500 text-white relative overflow-hidden">
          <div className="absolute right-2 top-2 text-6xl opacity-20">🕷️</div>
          <h3 className="text-lg sm:text-xl font-bold leading-relaxed relative z-10 drop-shadow-sm">
            {currentCase.question}
          </h3>
        </div>

        <div className="p-6 space-y-4">
          {currentCase.options.map((option, idx) => {
            const isCorrect = option.startsWith(currentCase.correctAnswer);
            const isSelected = selectedOption === option;
            
            let buttonClass = "w-full text-left p-4 rounded-2xl border-2 transition-all font-semibold text-lg relative overflow-hidden ";
            
            if (!showResult) {
              buttonClass += "border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 hover:shadow-md hover:-translate-y-1";
            } else {
              if (isCorrect) {
                buttonClass += "border-green-500 bg-green-50 text-green-800 shadow-md";
              } else if (isSelected && !isCorrect) {
                buttonClass += "border-red-500 bg-red-50 text-red-800 shadow-md";
              } else {
                buttonClass += "border-slate-200 opacity-50 text-slate-500";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                disabled={showResult}
                className={buttonClass}
              >
                <div className="flex justify-between items-center relative z-10">
                  <span>{option}</span>
                  {showResult && isCorrect && <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />}
                  {showResult && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {showResult && (
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105 shadow-lg"
          >
            {currentIndex < caseStudies.length - 1 ? 'Siguiente Caso' : 'Ver Resultados'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
