import { useState } from 'react';
import { FaUser, FaBell, FaMoon, FaSun, FaSave, FaCamera } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useTheme } from '../../hooks/useTheme';

export function Settings() {
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = () => {
    setIsLoading(true);
    // Simula salvamento
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up pb-20">
      
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Configurações</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Gerencie seus dados pessoais e preferências da plataforma.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Coluna Esquerda: Navegação Rápida (Opcional) ou Avatar Grande */}
        <div className="md:col-span-1 space-y-6">
          {/* Card de Avatar */}
          <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
            <div className="relative group cursor-pointer">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-slate-200 ring-4 ring-white dark:ring-slate-700">
                <img src="https://github.com/shadcn.png" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <FaCamera className="text-white text-2xl" />
              </div>
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Lucas Daniel</h2>
            <p className="text-sm text-slate-500">lucas@example.com</p>
            <span className="mt-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full text-xs font-bold uppercase">
              Plano Pro
            </span>
          </div>
        </div>

        {/* Coluna Direita: Formulários */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Seção: Perfil */}
          <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                <FaUser />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Dados Pessoais</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Nome Completo" defaultValue="Lucas Daniel" />
              <Input label="Cargo / Profissão" defaultValue="Desenvolvedor Fullstack" />
              <div className="sm:col-span-2">
                <Input label="Bio" placeholder="Conte um pouco sobre você..." />
              </div>
            </div>
          </div>

          {/* Seção: Preferências */}
          <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600">
                <FaSave /> {/* Ícone genérico de prefs */}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Preferências do App</h3>
            </div>

            <div className="space-y-4">
              {/* Toggle Tema */}
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? <FaMoon className="text-yellow-400" /> : <FaSun className="text-orange-500" />}
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Aparência</p>
                    <p className="text-xs text-slate-500">Alternar entre modo claro e escuro</p>
                  </div>
                </div>
                <button 
                  onClick={toggleTheme}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${theme === 'dark' ? 'bg-primary' : 'bg-slate-300'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </button>
              </div>

              {/* Toggle Notificações (Fake) */}
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  <FaBell className="text-slate-400" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Notificações de Estudo</p>
                    <p className="text-xs text-slate-500">Lembretes para manter a ofensiva</p>
                  </div>
                </div>
                <button className="w-12 h-6 rounded-full p-1 bg-primary cursor-pointer">
                  <div className="bg-white w-4 h-4 rounded-full shadow-md transform translate-x-6"></div>
                </button>
              </div>
            </div>
          </div>

          {/* Botão Salvar */}
          <div className="flex justify-end pt-4">
            <Button onClick={handleSave} disabled={isLoading} className="w-full sm:w-auto px-8">
              {isLoading ? 'Salvando...' : 'Salvar Alterações'}
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}