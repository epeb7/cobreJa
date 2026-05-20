import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />
      <main className="pt-16 pl-0 md:pl-72 min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
