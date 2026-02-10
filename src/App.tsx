import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Importação das Páginas
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { Onboarding } from './pages/onboarding/Onboarding';
import { Dashboard } from './pages/dashboard/Dashboard';
import { SubjectDetails } from './pages/subjects/SubjectDetails';
import { Player } from './pages/player/Player';
import { Subjects } from './pages/subjects/Subjects'; 
import { Stats } from './pages/stats/Stats';
import { Settings } from './pages/settings/Settings';
import { NotFound } from './pages/NotFound';

// Importação do Layout
import { AppLayout } from './components/layout/AppLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Rotas Públicas (Sem Sidebar) --- */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/onboarding" element={<Onboarding />} />

        {/* --- Rotas Protegidas (Com Sidebar/AppLayout) --- */}
        
        {/* 1. Dashboard Principal */}
        <Route path="/app" element={
          <AppLayout>
            <Dashboard />
          </AppLayout>
        } />

        {/* 2. Detalhes da Matéria (Rota Dinâmica com ID) */}
        <Route path="/app/subject/:id" element={
          <AppLayout>
            <SubjectDetails />
          </AppLayout>
        } />

        {/* 3. Player de Conteúdo */}
        <Route path="/app/content/:id" element={
          <AppLayout>
            <Player />
          </AppLayout>
        } />
        
        {/* 4. Explorar / Minhas Matérias */}
        <Route path="/app/subjects" element={
          <AppLayout>
            <Subjects />
          </AppLayout>
        } />

        {/* 4. Explorar / Minhas Matérias */}
        <Route path="/app/subjects" element={
          <AppLayout>
            <Subjects />
          </AppLayout>
        } />

        {/* 5. Desempenho / Stats */}
        <Route path="/app/stats" element={
          <AppLayout>
            <Stats />
          </AppLayout>
        } />

        {/* 5. Configurações */}
        <Route path="/app/settings" element={
          <AppLayout>
            <Settings />
          </AppLayout>
        } />

        {/* --- Redirecionamentos Padrão --- */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;