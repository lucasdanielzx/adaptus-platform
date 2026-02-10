import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulando delay de API
    setTimeout(() => {
      setIsLoading(false);
      navigate('/onboarding');
    }, 1500);
  };

  return (
    <AuthLayout 
      title="Crie sua conta" 
      subtitle="Comece sua jornada de aprendizado personalizado hoje."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="Nome Completo" 
          type="text" 
          placeholder="Ex: Lucas Daniel" 
          required 
        />
        
        <Input 
          label="Email" 
          type="email" 
          placeholder="seu@email.com" 
          required 
        />
        
        <Input 
          label="Senha" 
          type="password" 
          placeholder="Crie uma senha forte" 
          required 
        />

        <Input 
          label="Confirmar Senha" 
          type="password" 
          placeholder="Repita a senha" 
          required 
        />

        <div className="pt-2">
          <Button type="submit" fullWidth disabled={isLoading}>
            {isLoading ? 'Criando conta...' : 'Criar Conta'}
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Já tem uma conta?{' '}
          <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400">
            Fazer Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}