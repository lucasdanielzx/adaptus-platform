import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { INTERESTS } from '../../constants';
import { Button } from '../../components/ui/Button';
import { FaCheck, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

// Definindo os tipos de nível
type ProficiencyLevel = 'beginner' | 'intermediate' | 'advanced';

// Estrutura do item selecionado (ID + Nível)
interface SelectedInterest {
  id: string;
  level: ProficiencyLevel;
}

const LEVELS: { id: ProficiencyLevel; label: string; color: string }[] = [
  { id: 'beginner', label: 'Iniciante', color: 'bg-green-500' },
  { id: 'intermediate', label: 'Intermediário', color: 'bg-yellow-500' },
  { id: 'advanced', label: 'Avançado', color: 'bg-red-500' },
];

export function Onboarding() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  
  const [selections, setSelections] = useState<SelectedInterest[]>([]);

  const toggleInterest = (id: string) => {
    setSelections(prev => {
      const exists = prev.find(item => item.id === id);
      if (exists) {
        return prev.filter(item => item.id !== id);
      }
      return [...prev, { id, level: 'beginner' }];
    });
  };

  // Atualiza apenas o nível
  const updateLevel = (id: string, level: ProficiencyLevel, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelections(prev => 
      prev.map(item => item.id === id ? { ...item, level } : item)
    );
  };

  const handleFinish = () => {
    console.log('Dados finais:', selections);
    navigate('/app');
  };

  // Lógica para mensagem de progresso
  const remaining = 3 - selections.length;
  const isComplete = remaining <= 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300 flex flex-col items-center justify-center p-6 pt-24 md:p-6 relative">
      
      {/* Botão de Tema */}
      <button 
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-3 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-yellow-400 shadow-md hover:scale-110 transition-transform z-10"
      >
        {theme === 'dark' ? <FaSun size={20} /> : <FaMoon size={20} />}
      </button>

      <div className="max-w-6xl w-full animate-fade-in-up">
        
        {/* Cabeçalho */}
        <div className="text-center mb-10">
          <h1 className="text-2xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Personalize sua <span className="text-primary">Jornada</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto">
            Selecione <strong>pelo menos 3 tecnologias</strong> e defina seu nível em cada uma para continuarmos.
          </p>
        </div>

        {/* Grid de Interesses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {INTERESTS.map((interest) => {
            const selection = selections.find(s => s.id === interest.id);
            const isSelected = !!selection;
            
            return (
              <div
                key={interest.id}
                onClick={() => toggleInterest(interest.id)}
                className={`
                  relative group flex flex-col items-center p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300
                  ${isSelected 
                    ? 'border-primary bg-white dark:bg-slate-800 shadow-xl scale-[1.02]' 
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-dark-card hover:border-blue-300 dark:hover:border-slate-600'
                  }
                `}
              >
                <div className="flex flex-col items-center mb-4">
                  <span className={`text-4xl mb-3 transition-all duration-300 ${isSelected ? 'scale-110' : 'grayscale group-hover:grayscale-0'}`}>
                    {interest.icon}
                  </span>
                  <span className={`font-bold text-lg ${isSelected ? 'text-primary' : 'text-slate-600 dark:text-slate-300'}`}>
                    {interest.label}
                  </span>
                </div>

                {isSelected && selection && (
                  <div className="w-full animate-fade-in pt-4 border-t border-slate-100 dark:border-slate-700">
                    <p className="text-xs text-center text-slate-500 dark:text-slate-400 mb-2 font-medium uppercase tracking-wider">
                      Meu Nível
                    </p>
                    <div className="flex justify-between gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg">
                      {LEVELS.map((lvl) => (
                        <button
                          key={lvl.id}
                          onClick={(e) => updateLevel(interest.id, lvl.id, e)}
                          className={`
                            flex-1 py-1.5 px-2 text-[10px] sm:text-xs rounded-md font-semibold transition-all
                            ${selection.level === lvl.id 
                              ? `${lvl.color} text-white shadow-sm` 
                              : 'text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800'
                            }
                          `}
                          title={lvl.label}
                        >
                          {lvl.label.substring(0, 3)}
                        </button>
                      ))}
                    </div>
                    <p className="text-center text-xs mt-2 font-medium text-slate-600 dark:text-slate-300">
                      {LEVELS.find(l => l.id === selection.level)?.label}
                    </p>
                  </div>
                )}

                {isSelected && (
                  <div className="absolute top-3 right-3 text-primary">
                    <FaCheck />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer / Ação */}
        <div className="fixed bottom-0 left-0 w-full bg-white/80 dark:bg-dark-bg/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 p-4 z-20">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Mensagem Indicativa Dinâmica */}
            <div className="text-center sm:text-left">
              <p className={`text-sm font-medium transition-colors ${isComplete ? 'text-green-600 dark:text-green-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {isComplete 
                  ? "Tudo pronto! Você pode avançar." 
                  : `Selecione mais ${remaining} ${remaining === 1 ? 'opção' : 'opções'} para continuar.`
                }
              </p>
              {/* Barra de progresso visual */}
              <div className="w-32 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 mx-auto sm:mx-0 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${isComplete ? 'bg-green-500' : 'bg-primary'}`}
                  style={{ width: `${Math.min((selections.length / 3) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
            
            <Button 
              onClick={handleFinish} 
              disabled={!isComplete}
              className="w-full sm:w-auto px-8 rounded-full"
            >
              Finalizar Personalização
            </Button>
          </div>
        </div>

        <div className="h-32"></div>

      </div>
    </div>
  );
}