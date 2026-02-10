import { type ReactNode } from 'react';
import { FaGraduationCap, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 relative">
      
      {/* Botão de Tema Flutuante */}
      <button 
        onClick={toggleTheme}
        className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-yellow-400 shadow-md hover:scale-110 transition-transform border border-slate-100 dark:border-slate-700"
        title="Alternar Tema"
      >
        {theme === 'dark' ? <FaSun size={18} /> : <FaMoon size={18} />}
      </button>

      {/* Lado Esquerdo - Formulário */}
      <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-20 py-12 bg-white dark:bg-dark-bg transition-colors duration-300">
        <div className="w-full max-w-md mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-10 text-blue-600 dark:text-blue-500">
            <FaGraduationCap size={32} />
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Adaptus</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{title}</h1>
            <p className="text-slate-500 dark:text-slate-400">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>

      {/* Lado Direito - Branding */}
      <div className="hidden lg:flex flex-col justify-center px-12 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/80 to-slate-900/80"></div>
        
        <div className="relative z-10 max-w-lg mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Aprenda do seu jeito, no seu ritmo.</h2>
          <p className="text-lg text-blue-100 leading-relaxed">
            O Adaptus utiliza tecnologia para personalizar sua jornada de aprendizado. 
            Junte-se a milhares de estudantes que já transformaram sua forma de estudar.
          </p>
        </div>
      </div>

    </div>
  );
}