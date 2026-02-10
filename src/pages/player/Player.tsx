import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft, FaCheckCircle, FaPlay, FaFileAlt, FaChevronRight } from 'react-icons/fa';
import { CONTENTS, MY_SUBJECTS } from '../../constants';
import { Button } from '../../components/ui/Button';
import { FeedbackModal } from '../../components/feedback/FeedbackModal';

export function Player() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // 1. Buscar o conteúdo atual
  const currentContent = CONTENTS.find((c) => c.id === id);
  
  // 2. Buscar a matéria relacionada e a lista de aulas (playlist)
  const subject = MY_SUBJECTS.find((s) => s.id === currentContent?.subjectId);
  const playlist = CONTENTS.filter((c) => c.subjectId === currentContent?.subjectId);

  // Estado local para simular "Concluir Aula"
  const [isCompleted, setIsCompleted] = useState(currentContent?.completed || false);
  
  // Estado para controlar o Modal de Feedback
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    // Reseta o estado quando muda de aula
    if (currentContent) {
      setIsCompleted(currentContent.completed);
    }
  }, [id, currentContent]);

  if (!currentContent || !subject) return <div>Conteúdo não encontrado</div>;

  const handleNext = () => {
    const currentIndex = playlist.findIndex(c => c.id === currentContent.id);
    const nextContent = playlist[currentIndex + 1];
    if (nextContent) {
      navigate(`/app/content/${nextContent.id}`);
    } else {
      // Se acabou, volta para a matéria
      navigate(`/app/subject/${subject.id}`);
    }
  };

  // Lógica inteligente de conclusão: Só pede feedback se estiver marcando como VISTO pela primeira vez nessa sessão
  const handleToggleComplete = () => {
    if (!isCompleted) {
       setShowFeedback(true);
    }
    setIsCompleted(!isCompleted);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] animate-fade-in relative">
      
      {/* Header Compacto do Player */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Link 
            to={`/app/subject/${subject.id}`}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500"
          >
            <FaArrowLeft />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1">
              {currentContent.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {subject.title} • {currentContent.type === 'video' ? 'Vídeo Aula' : 'Leitura'}
            </p>
          </div>
        </div>

        <Button 
          variant="outline" 
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="hidden lg:flex"
        >
          {isSidebarOpen ? 'Esconder Lista' : 'Mostrar Lista'}
        </Button>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        
        {/* --- ÁREA PRINCIPAL (Vídeo ou Artigo) --- */}
        <div className="flex-1 flex flex-col overflow-y-auto pr-2 custom-scrollbar">
          
          <div className="bg-black rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 relative">
            {currentContent.type === 'video' ? (
              // Player de Vídeo (Simulado)
              <div className="aspect-video w-full relative group">
                {/* Imagem de Capa (Simulando thumbnail do video) */}
                <img 
                  src={currentContent.thumbnail} 
                  className="w-full h-full object-cover opacity-60" 
                  alt="Video Thumbnail"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center pl-1 hover:scale-110 transition-transform shadow-xl shadow-primary/50">
                    <FaPlay size={24} />
                  </button>
                </div>
                {/* Barra de Progresso Fake */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
                   <div className="h-full bg-red-600 w-[30%]"></div>
                </div>
              </div>
            ) : (
              // Modo Leitura (Artigo)
              <div className="p-8 md:p-12 bg-white dark:bg-dark-card min-h-[500px]">
                <div className="prose dark:prose-invert max-w-none">
                  <span className="text-primary font-bold uppercase tracking-wider text-xs">Artigo Completo</span>
                  <h2 className="text-3xl font-bold mt-2 mb-6">{currentContent.title}</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                  <h3>Principais Conceitos</h3>
                  <ul>
                    <li>Conceito fundamental A</li>
                    <li>Aplicação prática B</li>
                    <li>Casos de uso C</li>
                  </ul>
                  <p>
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Barra de Ações (Abaixo do conteúdo) */}
          <div className="mt-6 flex items-center justify-between p-4 bg-white dark:bg-dark-card rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <button 
                onClick={handleToggleComplete}
                className={`flex items-center gap-2 font-semibold transition-colors ${
                  isCompleted ? 'text-green-500' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                <FaCheckCircle size={20} />
                {isCompleted ? 'Aula Concluída' : 'Marcar como vista'}
              </button>
            </div>
            
            <Button onClick={handleNext} className="gap-2">
              Próxima Aula <FaChevronRight size={12} />
            </Button>
          </div>

        </div>

        {/* --- SIDEBAR (Playlist) --- */}
        {isSidebarOpen && (
          <div className="w-full lg:w-80 flex-shrink-0 bg-white dark:bg-dark-card border-l border-slate-200 dark:border-slate-800 overflow-y-auto hidden lg:block rounded-xl">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">Conteúdo do Curso</h3>
              <p className="text-xs text-slate-500">{playlist.length} aulas</p>
            </div>
            
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {playlist.map((item, index) => {
                const isActive = item.id === currentContent.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(`/app/content/${item.id}`)}
                    className={`w-full text-left p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex gap-3 ${
                      isActive ? 'bg-blue-50 dark:bg-blue-900/10 border-l-4 border-primary' : 'border-l-4 border-transparent'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-400 mt-1">{index + 1}</span>
                    <div>
                      <h4 className={`text-sm font-semibold line-clamp-2 ${isActive ? 'text-primary' : 'text-slate-700 dark:text-slate-300'}`}>
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                          {item.type === 'video' ? <FaPlay size={8} /> : <FaFileAlt size={8} />}
                          {item.duration}
                        </span>
                        {item.completed && <FaCheckCircle className="text-green-500 text-[10px]" />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* --- MODAL DE FEEDBACK (Fora do fluxo normal) --- */}
      <FeedbackModal 
        isOpen={showFeedback} 
        onClose={() => setShowFeedback(false)} 
        title={currentContent.title}
      />
      
    </div>
  );
}