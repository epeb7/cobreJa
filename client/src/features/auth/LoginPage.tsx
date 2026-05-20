import { useState } from 'react';
import { useLocation } from 'wouter';
import { AnimatedCanvas } from '@/components/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, ArrowRight, Zap } from 'lucide-react';
import { toast } from 'sonner';

export function LoginPage() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Preencha todos os campos');
      return;
    }

    setLoading(true);
    // Simular delay de login
    setTimeout(() => {
      toast.success('Login realizado com sucesso!');
      setLocation('/dashboard');
      setLoading(false);
    }, 1000);
  };

  const handleDemoLogin = () => {
    setEmail('demo@cobreja.com');
    setPassword('demo123');
    setTimeout(() => {
      toast.success('Entrando com conta de demonstração...');
      setLocation('/dashboard');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      <AnimatedCanvas />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mb-4 shadow-lg">
              <Zap size={28} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">CobreJá</h1>
            <p className="text-slate-400 text-lg">Gestão de Cobranças Inteligente</p>
          </div>

          {/* Login Card */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-3.5 text-slate-500" />
                  <Input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-3.5 text-slate-500" />
                  <Input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-white transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-700" />
                  Lembrar-me
                </label>
                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Esqueceu a senha?
                </a>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2.5 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-700" />
              <span className="text-xs text-slate-500">OU</span>
              <div className="flex-1 h-px bg-slate-700" />
            </div>

            {/* Demo Login */}
            <Button
              type="button"
              onClick={handleDemoLogin}
              variant="outline"
              className="w-full border-slate-600 text-slate-300 hover:bg-slate-700/50 hover:text-white transition-colors"
            >
              Acessar com Demo
            </Button>

            {/* Sign Up Link */}
            <p className="text-center text-slate-400 text-sm mt-6">
              Não tem conta?{' '}
              <a href="#" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Criar conta
              </a>
            </p>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-slate-500 text-xs">
            <p>© 2026 CobreJá. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
