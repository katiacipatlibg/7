import { useState } from 'react';
import { quizQuestions } from '../data';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

export default function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const question = quizQuestions[currentIndex];

  const handleOptionSelect = (option: string) => {
    if (showResult) return;
    setSelectedOption(option);
    setShowResult(true);
    
    const isCorrect = option.startsWith(question.correctAnswer);
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="bg-white rounded-3xl shadow-xl border-4 border-red-500 p-8 text-center max-w-2xl mx-auto relative overflow-hidden">
        <div className="absolute top-[-20px] right-[-20px] text-8xl opacity-10">🕸️</div>
        <h2 className="text-3xl font-black text-red-600 mb-4 uppercase tracking-wider">¡Sentido Arácnido Activado!</h2>
        <div className="text-6xl font-black text-blue-600 mb-6 drop-shadow-md">
          {score} / {quizQuestions.length}
        </div>
        <p className="text-xl text-slate-700 mb-8 font-medium">
          {score >= 20 ? '¡Excelente trabajo! Eres un verdadero héroe de la educación.' : 'Sigue practicando, ¡un gran poder conlleva una gran responsabilidad!'}
        </p>
        <button
          onClick={restartQuiz}
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full transition-all hover:scale-105 shadow-lg"
        >
          <RotateCcw className="w-5 h-5" />
          Intentar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-black text-red-600 flex items-center gap-2">
          <span>🕷️</span> Preguntas de Examen
        </h2>
        <span className="bg-blue-100 text-blue-800 font-black px-4 py-1 rounded-full border-2 border-blue-200 shadow-sm">
          {currentIndex + 1} / {quizQuestions.length}
        </span>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border-2 border-slate-200 p-6 sm:p-8 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -z-10"></div>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-8 leading-snug">
          {question.question}
        </h3>

        <div className="space-y-4">
          {question.options.map((option, idx) => {
            const isCorrect = option.startsWith(question.correctAnswer);
            const isSelected = selectedOption === option;
            
            let buttonClass = "w-full text-left p-4 rounded-2xl border-2 transition-all font-semibold text-lg relative overflow-hidden ";
            
            if (!showResult) {
              buttonClass += "border-slate-200 hover:border-red-400 hover:bg-red-50 text-slate-700 hover:shadow-md hover:-translate-y-1";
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
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105 shadow-lg"
          >
            {currentIndex < quizQuestions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
