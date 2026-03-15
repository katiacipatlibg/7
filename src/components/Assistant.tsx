import { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';
import { Send, User, Loader2 } from 'lucide-react';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

export default function Assistant() {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: '¡Hola! Soy tu amigable vecino asistente de estudio. Pregúntame cualquier duda sobre la Ley General de Educación de México y mi sentido arácnido te ayudará.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Eres un asistente experto en la Ley General de Educación de México, con la personalidad amigable, heroica y juvenil de un héroe arácnido (estilo Spider-Man). Usa referencias sutiles a telarañas, tu "sentido arácnido" o ser un "amigable vecino" al responder, pero mantén el rigor educativo y responde de manera clara a la siguiente pregunta del estudiante. Pregunta: ${userMessage}`,
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || 'Lo siento, mi sentido arácnido falló. No pude generar una respuesta.' }]);
    } catch (error) {
      console.error('Error calling Gemini:', error);
      setMessages(prev => [...prev, { role: 'model', text: '¡Ups! Hubo un enredo en mis telarañas al procesar tu solicitud. Por favor, intenta de nuevo.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] max-h-[70vh] bg-white rounded-3xl shadow-2xl border-4 border-red-600 overflow-hidden relative">
      <div className="absolute top-0 right-0 text-6xl opacity-10 pointer-events-none">🕸️</div>
      <div className="bg-red-600 p-4 text-white flex items-center gap-3 shadow-md relative z-10">
        <div className="bg-white w-10 h-10 flex items-center justify-center rounded-full shadow-sm">
          <span className="text-2xl">🕷️</span>
        </div>
        <div>
          <h2 className="text-xl font-black tracking-wide">Asistente Arácnido</h2>
          <p className="text-xs text-red-100 font-medium">Tu amigable vecino experto en la Ley</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/80 relative z-10">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-3xl shadow-sm ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white border-2 border-red-100 text-slate-800 rounded-tl-none'
            }`}>
              <div className="flex items-center gap-2 mb-2 opacity-80 text-xs font-bold uppercase tracking-wider">
                {msg.role === 'user' ? <User className="w-3 h-3" /> : (
                  <span className="text-sm">🕷️</span>
                )}
                {msg.role === 'user' ? 'Tú' : 'Asistente'}
              </div>
              <div className="prose prose-sm max-w-none prose-p:leading-relaxed">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border-2 border-red-100 p-4 rounded-3xl rounded-tl-none shadow-sm flex items-center gap-3 text-slate-500 font-medium">
              <Loader2 className="w-5 h-5 animate-spin text-red-500" />
              Mi sentido arácnido está procesando...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t-2 border-slate-100 relative z-10">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Lanza tu pregunta aquí..."
            className="flex-1 px-5 py-3 border-2 border-slate-200 rounded-full focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/20 transition-all font-medium text-slate-700"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-red-600 hover:bg-red-700 text-white p-3 px-5 rounded-full transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center shadow-md"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
