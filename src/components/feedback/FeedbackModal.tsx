import { useState } from 'react';
import { FaStar, FaTimes, FaSmile, FaMeh, FaFrown, FaCheckCircle } from 'react-icons/fa';
import { Button } from '../ui/Button';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export function FeedbackModal({ isOpen, onClose, title }: FeedbackModalProps) {
  const [rating, setRating] = useState(0);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = () => {
    // Aqui enviaria para a API
    console.log({ rating, difficulty });
    setSubmitted(true);
    
    // Fecha automaticamente após 2s
    setTimeout(() => {
      onClose();
      // Reseta para a próxima vez
      setTimeout(() => setSubmitted(false), 300); 
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      
      <div className="bg-white dark:bg-dark-card w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 transform transition-all scale-100 animate-fade-in-up">
        
        {/* Botão Fechar */}
        {!submitted && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            <FaTimes size={20} />
          </button>
        )}

        <div className="p-8 text-center">
          
          {submitted ? (
            // --- ESTADO DE SUCESSO ---
            <div className="py-8 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaCheckCircle size={40} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Obrigado!</h2>
              <p className="text-slate-500 dark:text-slate-400">
                Seu feedback ajuda a IA a personalizar sua trilha.
              </p>
            </div>
          ) : (
            // --- FORMULÁRIO ---
            <>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Aula Concluída! 🎉
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
                Como foi a aula "{title}"?
              </p>

              {/* 1. Seletor de Dificuldade */}
              <div className="mb-8">
                <p className="text-xs font-bold uppercase text-slate-400 mb-3 tracking-wider">O conteúdo estava:</p>
                <div className="flex justify-center gap-3">
                  {[
                    { id: 'easy', label: 'Fácil', icon: FaSmile, color: 'text-green-500 bg-green-50 dark:bg-green-900/20' },
                    { id: 'medium', label: 'Ideal', icon: FaMeh, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' },
                    { id: 'hard', label: 'Difícil', icon: FaFrown, color: 'text-red-500 bg-red-50 dark:bg-red-900/20' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setDifficulty(opt.id as any)}
                      className={`
                        flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all w-24
                        ${difficulty === opt.id 
                          ? `border-${opt.id === 'hard' ? 'red' : opt.id === 'medium' ? 'blue' : 'green'}-500 ${opt.color} scale-105` 
                          : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 grayscale hover:grayscale-0'
                        }
                      `}
                    >
                      <opt.icon size={24} />
                      <span className="text-xs font-bold">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Avaliação por Estrelas */}
              <div className="mb-8">
                <p className="text-xs font-bold uppercase text-slate-400 mb-3 tracking-wider">Qualidade do Material:</p>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className={`text-2xl transition-transform hover:scale-125 ${star <= rating ? 'text-yellow-400' : 'text-slate-200 dark:text-slate-700'}`}
                    >
                      <FaStar />
                    </button>
                  ))}
                </div>
              </div>

              <Button 
                fullWidth 
                onClick={handleSubmit} 
                disabled={!difficulty || rating === 0}
              >
                Enviar Feedback
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}