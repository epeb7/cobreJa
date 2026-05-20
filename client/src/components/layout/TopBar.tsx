import { useState } from 'react';
import { Search, Sun, Moon, Bell, User, ChevronDown } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';

export function TopBar() {
  const { theme, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? 'Bom dia' : currentHour < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <header className="fixed top-0 right-0 left-0 md:left-72 h-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/50 z-30 backdrop-blur-sm">
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex-1 flex items-center gap-6">
          <div className="hidden md:block">
            <p className="text-sm text-slate-400">{greeting}! 👋</p>
            <h2 className="text-lg font-semibold text-white">Bem-vindo de volta</h2>
          </div>

          <div className="hidden lg:flex flex-1 max-w-sm items-center gap-2 bg-slate-700/30 border border-slate-600/50 rounded-lg px-3 py-2 focus-within:border-blue-500/50 transition-colors">
            <Search size={18} className="text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Buscar clientes, acordos..."
              className="flex-1 bg-transparent text-white placeholder:text-slate-500 outline-none text-sm"
            />
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white"
            title="Alternar tema"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700/50 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <User size={18} className="text-white" />
              </div>
              <span className="hidden sm:block text-sm font-medium text-white">Você</span>
              <ChevronDown
                size={16}
                className={cn(
                  'text-slate-400 transition-transform',
                  userMenuOpen && 'rotate-180'
                )}
              />
            </button>

            {/* Dropdown Menu */}
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-slate-700">
                  <p className="text-sm font-medium text-white">João Silva</p>
                  <p className="text-xs text-slate-400">joao@cobreja.com</p>
                </div>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700/50 transition-colors">
                  Perfil
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700/50 transition-colors">
                  Configurações
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700/50 transition-colors border-t border-slate-700">
                  Documentação
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors border-t border-slate-700">
                  Sair
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
