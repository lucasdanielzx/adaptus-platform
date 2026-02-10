import { Link } from 'react-router-dom';
import { USER_STATS, MY_SUBJECTS } from '../../constants';
import { Button } from '../../components/ui/Button';
import { FaPlay, FaTrophy } from 'react-icons/fa';

export function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
          Olá, <span className="text-primary">Lucas Daniel</span> 👋
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Seu feed de aprendizado foi atualizado com novas recomendações.
        </p>
      </div>

      {/* Grid de Estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {USER_STATS.map((stat, index) => (
          <div 
            key={index} 
            className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${stat.color} text-white`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Seção de Matérias (Estilo Feed Infinito) */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Suas Trilhas Ativas
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {MY_SUBJECTS.map((subject) => (
            <div 
              key={subject.id} 
              className="group bg-white dark:bg-dark-card rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Imagem do Card */}
              <div className="h-40 overflow-hidden relative">
                <img 
                  src={subject.image} 
                  alt={subject.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 to-transparent"></div>
                
                {/* Badge de Nível */}
                <div className="absolute bottom-3 left-4">
                  <span className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                    {subject.level}
                  </span>
                </div>
              </div>

              {/* Corpo do Card */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className={`text-lg font-bold mb-2 group-hover:text-primary transition-colors ${subject.color ? '' : 'text-slate-900 dark:text-white'}`}>
                  {subject.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2 flex-1">
                  {subject.description}
                </p>

                {/* Estatísticas Rápidas */}
                <div className="flex items-center gap-4 mb-6 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <FaTrophy className="text-yellow-500" />
                    <span>{subject.masteredTopics} Tópicos Dominados</span>
                  </div>
                </div>

                <Link to={`/app/subject/${subject.id}`}>
                  <Button fullWidth className="gap-2 group-hover:bg-primary-dark">
                    <FaPlay size={12} /> Continuar Trilha
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}