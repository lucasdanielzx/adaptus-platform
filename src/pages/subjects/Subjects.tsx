import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaPlus, FaPlay } from 'react-icons/fa';
import { ALL_SUBJECTS, CATEGORIES } from '../../constants';
import { Button } from '../../components/ui/Button';

export function Subjects() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Lógica de Filtragem
  const filteredSubjects = ALL_SUBJECTS.filter((subject) => {
    const matchesSearch = subject.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          subject.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || subject.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-fade-in-up pb-20">
      
      {/* Cabeçalho e Busca */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Explorar Trilhas</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Descubra novas competências para sua carreira.
          </p>
        </div>
        
        {/* Barra de Busca Customizada */}
        <div className="w-full md:w-72 relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
            <FaSearch />
          </div>
          <input
            type="text"
            placeholder="Buscar tecnologia..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Filtros de Categoria (Scroll Horizontal no Mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
        <span className="text-slate-400 mr-2 hidden md:block"><FaFilter /></span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`
              whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
              ${selectedCategory === cat.id 
                ? 'bg-primary text-white border-primary shadow-md shadow-blue-500/20' 
                : 'bg-white dark:bg-dark-card text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary'
              }
            `}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid de Resultados */}
      {filteredSubjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSubjects.map((subject) => (
            <div 
              key={subject.id} 
              className="group bg-white dark:bg-dark-card rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Imagem */}
              <div className="h-44 overflow-hidden relative">
                <img 
                  src={subject.image} 
                  alt={subject.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                
                {/* Badge de Categoria */}
                <div className="absolute top-3 right-3">
                  <span className="bg-black/50 backdrop-blur-md text-white border border-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {subject.category}
                  </span>
                </div>
              </div>

              {/* Conteúdo */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {subject.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-4">
                    {subject.description}
                  </p>
                </div>

                {/* Botão de Ação: Matricular ou Continuar */}
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  {subject.enrolled ? (
                    <Link to={`/app/subject/${subject.id}`}>
                      <Button variant="outline" fullWidth className="group-hover:bg-primary group-hover:text-white group-hover:border-primary">
                        <FaPlay className="mr-2 text-xs" /> Continuar
                      </Button>
                    </Link>
                  ) : (
                    <Button fullWidth className="bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-primary dark:hover:bg-primary dark:hover:text-white">
                      <FaPlus className="mr-2 text-xs" /> Matricular-se
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Estado Vazio (Sem resultados)
        <div className="text-center py-20 bg-white dark:bg-dark-card rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
          <div className="inline-flex p-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 mb-4">
            <FaSearch size={24} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Nenhum resultado encontrado</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Tente buscar por outro termo ou limpe os filtros.
          </p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {setSearchTerm(''); setSelectedCategory('all');}}
          >
            Limpar Filtros
          </Button>
        </div>
      )}
    </div>
  );
}