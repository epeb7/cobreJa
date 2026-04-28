import { Search, Moon, Sun, Bell, User } from 'lucide-react';
import { useUIStore } from '@/stores';
import { getGreeting } from '@/lib/utils';

export function TopBar() {
  const { darkMode, toggleDarkMode } = useUIStore();

  return (
    <header className="fixed top-0 right-0 left-64 md:left-0 h-16 bg-card border-b border-border flex items-center justify-between px-6 z-30">
      <div className="flex-1">
        <p className="text-sm text-muted-foreground">{getGreeting()}, Prestador</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
          <Search size={18} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar..."
            className="bg-transparent text-sm outline-none placeholder-muted-foreground"
          />
        </div>

        <button
          onClick={toggleDarkMode}
          className="p-2 hover:bg-accent rounded-lg transition-colors"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="p-2 hover:bg-accent rounded-lg transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <button className="p-2 hover:bg-accent rounded-lg transition-colors">
          <User size={20} />
        </button>
      </div>
    </header>
  );
}
