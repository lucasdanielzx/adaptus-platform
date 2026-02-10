import { type ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaGraduationCap, FaHome, FaBook, FaChartLine, FaCog, FaSignOutAlt, FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { icon: FaHome, label: 'Dashboard', path: '/app' },
    { icon: FaBook, label: 'Minhas Matérias', path: '/app/subjects' },
    { icon: FaChartLine, label: 'Desempenho', path: '/app/stats' },
    { icon: FaCog, label: 'Configurações', path: '/app/settings' },
  ];

  const handleLogout = () => {
    // Aqui limparia o token/estado
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300 flex">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-white dark:bg-dark-card border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
      `}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-20 flex items-center px-8 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-primary">
              <FaGraduationCap size={28} />
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Adaptus</span>
            </div>
            {/* Fechar menu mobile */}
            <button className="ml-auto lg:hidden text-slate-500" onClick={() => setIsSidebarOpen(false)}>
              <FaTimes size={20} />
            </button>
          </div>

          {/* Menu Links */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium
                    ${isActive 
                      ? 'bg-primary text-white shadow-lg shadow-blue-500/30' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }
                  `}
                >
                  <item.icon size={20} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Footer Sidebar */}
          <div className="p-4 border-t border-slate-100 dark:border-slate-800">
             {/* Toggle Theme (Mobile/Desktop na sidebar) */}
             <button 
              onClick={toggleTheme}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all mb-2"
            >
              {theme === 'dark' ? <FaSun size={20} /> : <FaMoon size={20} />}
              <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}</span>
            </button>

            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
            >
              <FaSignOutAlt size={20} />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 w-full">
        {/* Header Mobile */}
        <header className="lg:hidden h-16 bg-white dark:bg-dark-card border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-2 text-primary font-bold text-lg">
            <FaGraduationCap /> Adaptus
          </div>
          <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600 dark:text-white p-2">
            <FaBars size={24} />
          </button>
        </header>

        {/* Page Content */}
        <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in-up">
          {children}
        </div>
      </main>

    </div>
  );
}