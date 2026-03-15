import { useState } from 'react';
import { Book, CheckSquare, Briefcase, MessageSquare } from 'lucide-react';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';
import Cases from './components/Cases';
import Assistant from './components/Assistant';

type Tab = 'flashcards' | 'quiz' | 'cases' | 'assistant';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('flashcards');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col relative overflow-hidden">
      {/* Background decorative elements (Spider Hero theme) */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        {/* Subtle grid/web pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#0f172a 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
        
        {/* Spider and Web Emojis */}
        <div className="absolute top-12 left-12 text-7xl opacity-10 rotate-45">🕸️</div>
        <div className="absolute bottom-24 right-12 text-8xl opacity-10 -rotate-12">🕸️</div>
        <div className="absolute top-1/3 right-20 text-5xl opacity-20 animate-bounce" style={{ animationDuration: '3s' }}>🕷️</div>
        <div className="absolute bottom-1/3 left-16 text-4xl opacity-15">🕷️</div>
        
        {/* Hero Colors Glow */}
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-red-500/15 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-blue-500/15 blur-3xl"></div>
      </div>

      {/* Hanging Spider */}
      <div className="fixed top-0 right-8 md:right-16 z-50 pointer-events-none animate-swing flex flex-col items-center">
        <div className="w-0.5 h-16 md:h-32 bg-slate-400/60 shadow-sm"></div>
        <span className="text-5xl md:text-6xl rotate-180 drop-shadow-xl opacity-80 -mt-2">🕷️</span>
      </div>

      {/* Header */}
      <header className="bg-red-600 shadow-md border-b border-red-700 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-inner border-2 border-red-700 overflow-hidden">
              <span className="text-2xl">🕷️</span>
            </div>
            <h1 className="text-xl font-black text-white tracking-tight drop-shadow-sm">
              Ley General de Educación <span className="text-blue-200">MX</span>
            </h1>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-1">
            <TabButton active={activeTab === 'flashcards'} onClick={() => setActiveTab('flashcards')} icon={<Book className="w-4 h-4" />} text="Tarjetas" />
            <TabButton active={activeTab === 'quiz'} onClick={() => setActiveTab('quiz')} icon={<CheckSquare className="w-4 h-4" />} text="Examen" />
            <TabButton active={activeTab === 'cases'} onClick={() => setActiveTab('cases')} icon={<Briefcase className="w-4 h-4" />} text="Casos" />
            <TabButton active={activeTab === 'assistant'} onClick={() => setActiveTab('assistant')} icon={<MessageSquare className="w-4 h-4" />} text="Asistente" />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10">
        {activeTab === 'flashcards' && <Flashcards />}
        {activeTab === 'quiz' && <Quiz />}
        {activeTab === 'cases' && <Cases />}
        {activeTab === 'assistant' && <Assistant />}
      </main>

      {/* Mobile Nav */}
      <div className="md:hidden bg-white border-t border-slate-200 fixed bottom-0 w-full z-20 pb-safe">
        <div className="flex justify-around p-2">
          <MobileTabButton active={activeTab === 'flashcards'} onClick={() => setActiveTab('flashcards')} icon={<Book className="w-6 h-6" />} text="Tarjetas" />
          <MobileTabButton active={activeTab === 'quiz'} onClick={() => setActiveTab('quiz')} icon={<CheckSquare className="w-6 h-6" />} text="Examen" />
          <MobileTabButton active={activeTab === 'cases'} onClick={() => setActiveTab('cases')} icon={<Briefcase className="w-6 h-6" />} text="Casos" />
          <MobileTabButton active={activeTab === 'assistant'} onClick={() => setActiveTab('assistant')} icon={<MessageSquare className="w-6 h-6" />} text="Asistente" />
        </div>
      </div>

      {/* Footer / Watermark */}
      <footer className="py-6 text-center z-10 pb-24 md:pb-6">
        <div className="inline-flex items-center justify-center gap-2 opacity-60 hover:opacity-100 transition-opacity bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm shadow-sm">
          <span className="text-sm font-black tracking-widest uppercase text-slate-700">Miss Karu</span>
          <span className="text-red-600 text-lg">🕷️</span>
          <span className="text-slate-800 text-lg">🕸️</span>
        </div>
      </footer>
    </div>
  );
}

function TabButton({ active, onClick, icon, text }: { active: boolean; onClick: () => void; icon: React.ReactNode; text: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
        active 
          ? 'bg-white text-red-600 shadow-sm' 
          : 'text-red-100 hover:bg-red-500 hover:text-white'
      }`}
    >
      {icon}
      {text}
    </button>
  );
}

function MobileTabButton({ active, onClick, icon, text }: { active: boolean; onClick: () => void; icon: React.ReactNode; text: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full py-2 gap-1 rounded-xl transition-colors ${
        active ? 'text-red-600' : 'text-slate-500 hover:text-red-500'
      }`}
    >
      {icon}
      <span className="text-[10px] font-bold">{text}</span>
    </button>
  );
}
