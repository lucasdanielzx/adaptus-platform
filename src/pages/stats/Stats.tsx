import { FaFire, FaClock, FaTrophy, FaCalendarCheck } from 'react-icons/fa';
import { WEEKLY_ACTIVITY, ACHIEVEMENTS } from '../../constants';

export function Stats() {
  return (
    <div className="space-y-8 animate-fade-in-up pb-20">
      
      {/* Cabeçalho */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Seu Desempenho</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Acompanhe sua evolução e celebre suas conquistas.
        </p>
      </div>

      {/* Grid de Métricas Principais (Destaque) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Ofensiva (Streak) */}
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-20 transform translate-x-1/4 -translate-y-1/4">
            <FaFire size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2 opacity-90">
              <FaFire /> <span className="font-bold uppercase text-xs tracking-wider">Ofensiva Atual</span>
            </div>
            <p className="text-4xl font-bold mb-1">7 Dias</p>
            <p className="text-sm opacity-80">Você está "on fire"! Continue assim.</p>
          </div>
        </div>

        {/* Card 2: Horas Totais */}
        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl">
              <FaClock size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Horas Estudadas</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">12.5h</p>
            </div>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full w-[65%] rounded-full"></div>
          </div>
          <p className="text-xs text-slate-400 mt-2 text-right">Meta semanal: 20h</p>
        </div>

        {/* Card 3: Nível Geral */}
        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 text-purple-600 rounded-xl">
              <FaTrophy size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Nível Geral</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">Intermediário</p>
            </div>
          </div>
           <p className="text-xs text-slate-500 dark:text-slate-400">
             Você está no top <strong>15%</strong> dos alunos desta semana.
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- GRÁFICO DE ATIVIDADE (2/3 da largura) --- */}
        <div className="lg:col-span-2 bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FaCalendarCheck className="text-primary" /> Atividade Semanal
            </h3>
            <span className="text-sm text-slate-500">Últimos 7 dias</span>
          </div>

          {/* O Gráfico CSS Puro */}
          <div className="flex items-end justify-between h-64 gap-2 sm:gap-4 px-2">
            {WEEKLY_ACTIVITY.map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-2 w-full group cursor-pointer">
                {/* Tooltip (Hover) */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -mt-10 bg-slate-900 text-white text-xs py-1 px-2 rounded mb-2">
                  {item.hours}h
                </div>
                
                {/* A Barra */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-xl relative h-full flex items-end overflow-hidden group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
                  <div 
                    className={`w-full ${item.height} bg-primary rounded-t-xl transition-all duration-1000 ease-out group-hover:bg-primary-dark relative`}
                  >
                    {/* Brilho no topo da barra */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-white/30"></div>
                  </div>
                </div>
                
                {/* Label do dia */}
                <span className="text-xs font-bold text-slate-400 group-hover:text-primary transition-colors">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* --- LISTA DE CONQUISTAS (1/3 da largura) --- */}
        <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <FaTrophy className="text-yellow-500" /> Conquistas Recentes
          </h3>

          <div className="space-y-4">
            {ACHIEVEMENTS.map((achievement) => (
              <div 
                key={achievement.id} 
                className={`flex items-center gap-4 p-3 rounded-xl transition-all ${
                  achievement.earned 
                    ? 'bg-slate-50 dark:bg-slate-800/50' 
                    : 'bg-transparent opacity-60 grayscale'
                }`}
              >
                <div className="text-2xl w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-800 rounded-full shadow-sm">
                  {achievement.icon}
                </div>
                
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {achievement.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {achievement.desc}
                  </p>
                  
                  {/* Barra de progresso para conquistas não ganhas */}
                  {!achievement.earned && achievement.total && (
                    <div className="mt-2 h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-yellow-500" 
                        style={{ width: `${(achievement.progress! / achievement.total) * 100}%` }}
                      ></div>
                    </div>
                  )}
                </div>

                {achievement.earned && (
                   <div className="text-green-500 text-xs font-bold bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded">
                     {achievement.date?.substring(0, 5)}
                   </div>
                )}
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-2 text-sm text-slate-500 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors">
            Ver todas as conquistas
          </button>
        </div>

      </div>
    </div>
  );
}