import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPlay, FaCheckCircle, FaLock, FaClock, FaBrain, FaMagic, FaLayerGroup } from 'react-icons/fa';
import { MY_SUBJECTS, CONTENTS } from '../../constants';
import { Button } from '../../components/ui/Button';

const PROFICIENCY_LEVELS = ['Iniciante', 'Intermediário', 'Avançado'];

export function SubjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const subjectData = MY_SUBJECTS.find((s) => s.id === id);
  const subjectContents = CONTENTS.filter((c) => c.subjectId === id);

  const [currentLevel, setCurrentLevel] = useState(subjectData?.level || 'Iniciante');

  useEffect(() => {
    if (subjectData) {
      setCurrentLevel(subjectData.level);
    }
  }, [subjectData]);

  if (!subjectData) return (
    <div className="flex flex-col items-center justify-center h-[50vh] gap-4">
      <p className="text-slate-500">Matéria não encontrada.</p>
      <Button onClick={() => navigate('/app')}>Voltar</Button>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up pb-20">
      
      {/* Header de Navegação */}
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <Link 
            to="/app" 
            className="p-2 mt-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors flex-shrink-0"
          >
            <FaArrowLeft size={20} />
          </Link>
          
          <div className="w-full">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              {subjectData.title}
            </h1>
            
            {/* --- SELETOR DE NÍVEL --- */}
            <div className="mt-4">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2 flex items-center gap-1">
                <FaLayerGroup /> Nível de Proficiência
              </p>

              <div className="grid grid-cols-3 md:inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg w-full md:w-auto gap-1">
                {PROFICIENCY_LEVELS.map((level) => (
                  <button
                    key={level}
                    onClick={() => setCurrentLevel(level)}
                    className={`
                      /* Altura reduzida (py-1.5) e texto ajustado */
                      px-1 py-1.5 md:px-4 md:py-1.5 rounded-md text-[10px] sm:text-xs font-bold uppercase tracking-wide transition-all duration-300 flex items-center justify-center
                      ${currentLevel === level 
                        ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' 
                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-700/50'
                      }
                    `}
                  >
                    <span className="truncate">{level}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Header de Recomendação */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 dark:from-blue-900/40 dark:to-slate-900 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden border border-slate-700">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3 text-blue-300 font-medium text-xs md:text-sm uppercase tracking-wide">
              <FaMagic /> Recomendado para nível {currentLevel}
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
              {currentLevel === 'Iniciante' && <span>Domine os <span className="text-cyan-400">Fundamentos Essenciais</span></span>}
              {currentLevel === 'Intermediário' && <span>Aprofunde em <span className="text-cyan-400">Padrões e Boas Práticas</span></span>}
              {currentLevel === 'Avançado' && <span>Explore <span className="text-cyan-400">Arquitetura Complexa</span></span>}
            </h2>
            
            <p className="text-slate-300 text-base md:text-lg mb-6 max-w-xl leading-relaxed">
              {currentLevel === 'Iniciante' && "Separamos conteúdos introdutórios para criar uma base sólida."}
              {currentLevel === 'Intermediário' && "Conteúdos focados em otimização e ferramentas do dia a dia."}
              {currentLevel === 'Avançado' && "Desafios técnicos, performance e internals da tecnologia."}
            </p>
            
            <div className="flex flex-wrap gap-3">
               <Button 
                onClick={() => {
                  const nextClass = subjectContents.find(c => !c.completed) || subjectContents[0];
                  navigate(`/app/content/${nextClass?.id}`);
                }}
                className="bg-primary hover:bg-primary-dark border-none px-6 py-3 w-full sm:w-auto text-base shadow-lg shadow-blue-500/20"
              >
                <FaPlay className="mr-2" size={14} /> Começar Aula
              </Button>
            </div>
          </div>
          
          <div className="hidden lg:block w-64 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <p className="text-xs text-slate-400 uppercase mb-2">Sua Evolução</p>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-3xl font-bold">{subjectData.masteredTopics}</span>
              <span className="text-sm text-slate-400 mb-1">tópicos dominados</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-green-400 w-3/4"></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">
              <FaBrain className="inline mr-1"/> IA ajustada para: <strong>{currentLevel}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Lista de Conteúdos */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white pl-2 border-l-4 border-primary">
            Trilha {currentLevel}
          </h3>
        </div>

        <div className="space-y-4">
          {subjectContents.map((content, index) => {
             const isLocked = content.isLocked;
             const isCompleted = content.completed;

             return (
                <div 
                  key={content.id}
                  onClick={() => !isLocked && navigate(`/app/content/${content.id}`)}
                  className={`
                    group relative flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300
                    ${isLocked 
                      ? 'opacity-60 bg-slate-50 dark:bg-dark-card/50 border-slate-200 dark:border-slate-800 cursor-not-allowed' 
                      : 'bg-white dark:bg-dark-card border-slate-200 dark:border-slate-700 hover:border-primary cursor-pointer hover:shadow-md hover:scale-[1.01]'
                    }
                  `}
                >
                  <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-slate-200">
                    <img src={content.thumbnail} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                       <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                        content.type === 'video' 
                          ? 'border-red-200 text-red-600 bg-red-50 dark:bg-red-900/20' 
                          : 'border-blue-200 text-blue-600 bg-blue-50 dark:bg-blue-900/20'
                      }`}>
                        {content.type === 'video' ? 'Vídeo' : 'Artigo'}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <FaClock size={10} /> {content.duration}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors text-sm sm:text-base line-clamp-2">
                      {content.title}
                    </h4>
                  </div>
                  <div className="pr-2 sm:pr-4">
                    {isCompleted ? <FaCheckCircle className="text-green-500 text-xl" /> : 
                     isLocked ? <FaLock className="text-slate-400 text-lg" /> : 
                     <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors"><FaPlay size={12}/></div>}
                  </div>
                </div>
             );
          })}
        </div>
      </div>
    </div>
  );
}