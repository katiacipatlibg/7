import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { flashcards } from '../data';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

export default function Flashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 150);
  };

  const card = flashcards[currentIndex];

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-black text-red-600 mb-2 drop-shadow-sm flex items-center justify-center gap-2">
          <span>🕸️</span> Tarjetas de Estudio <span>🕸️</span>
        </h2>
        <p className="text-slate-600 font-medium">Tarjeta {currentIndex + 1} de {flashcards.length}</p>
      </div>

      <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] perspective-1000 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
        <motion.div
          className="w-full h-full relative preserve-3d"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        >
          {/* Front */}
          <div className="absolute w-full h-full backface-hidden bg-white border-4 border-red-500 rounded-3xl shadow-[0_10px_30px_rgba(220,38,38,0.2)] flex flex-col items-center justify-center p-8 text-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-50 to-white">
            <div className="absolute top-4 left-4 text-red-300">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div className="absolute top-4 right-4 text-red-200 text-3xl opacity-50">🕷️</div>
            <h3 className="text-xl sm:text-3xl font-black text-blue-700 mb-4 uppercase tracking-wide">{card.title}</h3>
            <p className="text-lg sm:text-2xl font-bold text-slate-800">{card.concept}</p>
          </div>

          {/* Back */}
          <div className="absolute w-full h-full backface-hidden bg-blue-600 border-4 border-blue-800 rounded-3xl shadow-[0_10px_30px_rgba(37,99,235,0.3)] flex flex-col items-center justify-center p-6 sm:p-10 text-center [transform:rotateY(180deg)] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500 to-blue-700">
            <div className="absolute top-4 left-4 text-blue-300">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div className="absolute bottom-4 right-4 text-blue-400 text-4xl opacity-30">🕸️</div>
            <p className="text-base sm:text-lg text-white leading-relaxed font-semibold drop-shadow-md">
              {card.definition}
            </p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-center gap-6 mt-8">
        <button
          onClick={prevCard}
          className="p-4 rounded-full bg-white text-red-600 shadow-lg hover:bg-red-50 hover:scale-110 transition-all border-2 border-red-200"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button
          onClick={nextCard}
          className="p-4 rounded-full bg-white text-red-600 shadow-lg hover:bg-red-50 hover:scale-110 transition-all border-2 border-red-200"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
