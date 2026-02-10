// --- TYPES ---
export interface Subject {
  id: string;
  title: string;
  description: string;
  icon: string; // Identificador para o react-icons
  progress: number; // 0 a 100
  color: string;
}

export interface Content {
  id: string;
  subjectId: string;
  title: string;
  type: 'video' | 'article';
  duration: string; // "10 min" ou "5 min leitura"
  thumbnail?: string;
  url: string; // Link do video ou texto do artigo
  completed: boolean;
}

// --- MOCK DATA ---

export const SUBJECTS: Subject[] = [
  {
    id: 'react-adv',
    title: 'React Avançado',
    description: 'Hooks, Performance e Design Patterns.',
    icon: 'FaReact',
    progress: 45,
    color: 'text-cyan-400'
  },
  {
    id: 'fin-basica',
    title: 'Educação Financeira',
    description: 'Investimentos e controle de gastos.',
    icon: 'FaMoneyBill',
    progress: 10,
    color: 'text-green-400'
  }
];

export const RECOMMENDED_CONTENTS: Content[] = [
  {
    id: 'c1',
    subjectId: 'react-adv',
    title: 'Entendendo o useEffect de vez',
    type: 'video',
    duration: '12 min',
    url: 'https://youtube.com/...',
    completed: false
  },
  {
    id: 'c2',
    subjectId: 'react-adv',
    title: 'Artigo: Otimizando re-renders',
    type: 'article',
    duration: '5 min leitura',
    url: 'Texto longo do artigo aqui...',
    completed: true
  }
];

export const INTERESTS = [
  { id: 'react', label: 'React.js', icon: '⚛️' },
  { id: 'ts', label: 'TypeScript', icon: '📘' },
  { id: 'ux', label: 'UX/UI Design', icon: '🎨' },
  { id: 'node', label: 'Node.js', icon: '🟢' },
  { id: 'sql', label: 'Banco de Dados', icon: '🗄️' },
  { id: 'fin', label: 'Finanças', icon: '💰' },
  { id: 'mkt', label: 'Marketing', icon: '📢' },
  { id: 'agi', label: 'Metodologias Ágeis', icon: '🔄' },
];

export const USER_STATS = [
  { label: 'Matérias em Progresso', value: '4', icon: '📚', color: 'bg-blue-500' },
  { label: 'Horas Estudadas', value: '12.5h', icon: '⏱️', color: 'bg-purple-500' },
  { label: 'Dias Seguidos (Ofensiva)', value: '7', icon: '🔥', color: 'bg-orange-500' },
  { label: 'Conteúdos Concluídos', value: '18', icon: '✅', color: 'bg-green-500' },
];

export const MY_SUBJECTS = [
  { 
    id: 'react-adv', 
    title: 'Ecossistema React', 
    description: 'Foco atual em Performance e State Managers.', 
    level: 'Avançado',
    masteredTopics: 14,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    color: 'text-cyan-400'
  },
  { 
    id: 'ux-ui', 
    title: 'UX & Design System', 
    description: 'Estudando heurísticas e acessibilidade.', 
    level: 'Iniciante',
    masteredTopics: 3,
    image: 'https://www.uxdesigninstitute.com/blog/wp-content/uploads/2024/11/101_UX_vs_UI_illustration_blog-1.png',
    color: 'text-pink-400'
  },
  { 
    id: 'ts-master', 
    title: 'TypeScript', 
    description: 'Aprofundando em Generics e Decorators.', 
    level: 'Intermediário',
    masteredTopics: 8,
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=800&q=80',
    color: 'text-blue-500'
  },
];


export const CONTENTS = [
  // Conteúdos de React (ID: react-adv)
  {
    id: 'c1',
    subjectId: 'react-adv',
    title: 'O que são Hooks e por que usar?',
    type: 'video',
    duration: '12 min',
    completed: true,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c2',
    subjectId: 'react-adv',
    title: 'useEffect: O Guia Definitivo',
    type: 'article',
    duration: '8 min leitura',
    completed: true,
    thumbnail: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c3',
    subjectId: 'react-adv',
    title: 'Gerenciamento de Estado com Zustand',
    type: 'video',
    duration: '25 min',
    completed: false, // Aula atual
    thumbnail: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c4',
    subjectId: 'react-adv',
    title: 'Otimização com useMemo e useCallback',
    type: 'video',
    duration: '18 min',
    completed: false,
    isLocked: true, // Aula futura (bloqueada)
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80'
  },

  // Conteúdos de UX/UI (ID: ux-ui)
  {
    id: 'u1',
    subjectId: 'ux-ui',
    title: 'Heurísticas de Nielsen',
    type: 'article',
    duration: '15 min leitura',
    completed: false,
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80'
  }
];

// Categorias para filtro
export const CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'design', label: 'Design' },
  { id: 'devops', label: 'DevOps' },
];

// Catálogo Completo (Simulação)
export const ALL_SUBJECTS = [
  { 
    id: 'react-adv', 
    title: 'Ecossistema React', 
    description: 'Domine Hooks, Context API e Performance.', 
    category: 'frontend',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    enrolled: true
  },
  { 
    id: 'ux-ui', 
    title: 'UX & Design System', 
    description: 'Crie interfaces que os usuários amam usar.', 
    category: 'design',
    image: 'https://www.uxdesigninstitute.com/blog/wp-content/uploads/2024/11/101_UX_vs_UI_illustration_blog-1.png',
    enrolled: true
  },
  { 
    id: 'ts-master', 
    title: 'TypeScript Mastery', 
    description: 'Tipagem estática para aplicações robustas.', 
    category: 'frontend',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=800&q=80',
    enrolled: true
  },
  { 
    id: 'node-api', 
    title: 'API Rest com Node.js', 
    description: 'Construa backends escaláveis e seguros.', 
    category: 'backend',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=80',
    enrolled: false 
  },
  { 
    id: 'flutter-dev', 
    title: 'Flutter Mobile', 
    description: 'Apps nativos para iOS e Android com um código.', 
    category: 'mobile',
    image: 'https://images.unsplash.com/photo-1617042375876-a13e36732a04?auto=format&fit=crop&w=800&q=80',
    enrolled: false
  },
  { 
    id: 'docker-k8s', 
    title: 'Docker e Kubernetes', 
    description: 'Containerização e orquestração moderna.', 
    category: 'devops',
    image: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&w=800&q=80',
    enrolled: false
  },
];

export const WEEKLY_ACTIVITY = [
  { day: 'Dom', hours: 2, height: 'h-16' },
  { day: 'Seg', hours: 4.5, height: 'h-32' },
  { day: 'Ter', hours: 3, height: 'h-24' },
  { day: 'Qua', hours: 5, height: 'h-40' },
  { day: 'Qui', hours: 1.5, height: 'h-12' },
  { day: 'Sex', hours: 3.5, height: 'h-28' },
  { day: 'Sáb', hours: 0, height: 'h-1' },
];

export const ACHIEVEMENTS = [
  { id: 1, title: 'Primeiros Passos', desc: 'Concluiu a primeira aula', icon: '🚀', earned: true, date: '10/02/2026' },
  { id: 2, title: 'Constância', desc: 'Estudou 3 dias seguidos', icon: '🔥', earned: true, date: '12/02/2026' },
  { id: 3, title: 'Devorador de Livros', desc: 'Leu 5 artigos técnicos', icon: '📖', earned: false, progress: 3, total: 5 },
  { id: 4, title: 'Mestre do React', desc: 'Finalizou a trilha React', icon: '⚛️', earned: false, progress: 75, total: 100 },
];