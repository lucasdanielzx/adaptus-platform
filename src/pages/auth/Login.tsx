import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { FaGoogle, FaGithub } from 'react-icons/fa';

export function Login() {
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
      title="Bem-vindo de volta!" 
      subtitle="Insira suas credenciais para acessar sua conta."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input 
          label="Email" 
          type="email" 
          placeholder="seu@email.com" 
          required 
        />
        
        <div className="space-y-1">
          <Input 
            label="Senha" 
            type="password" 
            placeholder="••••••••" 
            required 
          />
          <div className="flex justify-end">
            <Link to="#" className="text-xs font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400">
              Esqueceu a senha?
            </Link>
          </div>
        </div>

        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? 'Entrando...' : 'Entrar na Plataforma'}
        </Button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white dark:bg-dark-bg px-2 text-slate-500">Ou continue com</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline">
            <FaGoogle className="mr-2" /> Google
          </Button>
          <Button type="button" variant="outline">
            <FaGithub className="mr-2" /> GitHub
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Não tem uma conta?{' '}
          <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400">
            Cadastre-se gratuitamente
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}