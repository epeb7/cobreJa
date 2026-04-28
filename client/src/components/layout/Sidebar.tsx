import { Link } from 'wouter';
import { LayoutDashboard, Users, Briefcase, FileText, TrendingUp, Menu, X } from 'lucide-react';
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
          'fixed left-0 top-0 h-screen w-64 bg-card border-r border-border transition-transform duration-300 z-40',
          'md:translate-x-0',
          !sidebarOpen && '-translate-x-full'
        )}
      >
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-bold text-primary">CobreJá</h1>
          <p className="text-sm text-muted-foreground">Gestão de Cobranças</p>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map(item => (
            <Link key={item.href} href={item.href}>
              <a className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-accent transition-colors text-foreground hover:text-accent-foreground">
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </a>
            </Link>
          ))}
        </nav>
      </aside>

      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-primary-foreground rounded-lg"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </>
  );
}
