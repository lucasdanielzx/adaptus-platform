import { Link } from 'react-router-dom';
import { FaMapSigns, FaHome } from 'react-icons/fa';
import { Button } from '../components/ui/Button';

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-dark-bg p-6 text-center transition-colors duration-300">
      
      <div className="bg-white dark:bg-dark-card p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 max-w-lg w-full relative overflow-hidden">
        
        {/* Elemento Decorativo de Fundo */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="text-8xl font-black text-slate-200 dark:text-slate-700 mb-4 select-none">
            404
          </div>

          <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-full mb-6 animate-bounce">
            <FaMapSigns size={40} />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Ops! Caminho não encontrado.
          </h1>
          
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Parece que você explorou uma área desconhecida do conhecimento. 
            Essa página não existe ou foi movida.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Link to="/app" className="w-full">
              <Button fullWidth className="gap-2">
                <FaHome /> Voltar ao Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <p className="mt-8 text-sm text-slate-400">
        Adaptus Learning Technologies © 2026
      </p>
    </div>
  );
}