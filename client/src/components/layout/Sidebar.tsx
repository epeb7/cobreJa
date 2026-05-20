import { Link } from 'wouter';
import { LayoutDashboard, Users, Briefcase, FileText, TrendingUp, Menu, X, LogOut, Settings } from 'lucide-react';
import { useUIStore } from '@/stores';
import { cn } from '@/lib/utils';

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { label: 'Clientes', icon: Users, href: '/clients' },
  { label: 'Serviços', icon: Briefcase, href: '/services' },
  { label: 'Acordos', icon: FileText, href: '/agreements' },
  { label: 'Financeiro', icon: TrendingUp, href: '/financial' },
];

export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <>
      <aside
        className={cn(
          'fixed left-0 top-0 h-screen w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700/50 transition-transform duration-300 z-40 flex flex-col',
          'md:translate-x-0',
          !sidebarOpen && '-translate-x-full'
        )}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-700/50">
          <Link href="/dashboard" className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-blue-500/50 transition-shadow">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CobreJá</h1>
              <p className="text-xs text-slate-400">Gestão de Cobranças</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200 group"
            >
              <item.icon size={20} className="group-hover:text-blue-400 transition-colors" />
              <span className="font-medium">{item.label}</span>
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </nav>

        {/* Footer Section */}
        <div className="p-4 border-t border-slate-700/50 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200 group">
            <Settings size={20} className="group-hover:text-blue-400 transition-colors" />
            <span className="font-medium">Configurações</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 group">
            <LogOut size={20} />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </>
  );
}
