import { useEffect } from 'react';
import { AppLayout } from '@/components/layout';
import { KPICard } from '@/components/shared';
import { useClientStore, useAgreementStore } from '@/stores';
import { formatCurrency } from '@/lib/utils';
import { DollarSign, AlertCircle, TrendingUp, Wallet } from 'lucide-react';

export function DashboardPage() {
  const { clients, fetchClients } = useClientStore();
  const { agreements, fetchAgreements } = useAgreementStore();

  useEffect(() => {
    fetchClients();
    fetchAgreements();
  }, []);

  // Calcular KPIs
  const totalDueToday = clients.reduce((sum, c) => sum + c.totalDue, 0);
  const totalDue = clients.reduce((sum, c) => sum + c.totalDue, 0);
  const overdueCount = clients.filter(c => c.status === 'OVERDUE').length;
  const receivedThisMonth = clients.reduce((sum, c) => sum + c.totalPaid, 0);

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Dashboard</h1>
          <p className="text-slate-400 mt-2 text-lg">Visão geral do seu negócio em tempo real</p>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="A Receber Hoje"
            value={formatCurrency(totalDueToday)}
            icon={<DollarSign size={32} />}
            variant="primary"
            trend={12}
          />
          <KPICard
            title="Total a Receber"
            value={formatCurrency(totalDue)}
            icon={<Wallet size={32} />}
            variant="warning"
          />
          <KPICard
            title="Inadimplentes"
            value={overdueCount}
            icon={<AlertCircle size={32} />}
            variant="danger"
            trend={-5}
          />
          <KPICard
            title="Recebido no Mês"
            value={formatCurrency(receivedThisMonth)}
            icon={<TrendingUp size={32} />}
            variant="success"
            trend={8}
          />
        </div>

        {/* Placeholder para próximos componentes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card p-6 rounded-lg border border-border">
            <h2 className="text-lg font-semibold mb-4">Próximos Vencimentos</h2>
            <p className="text-muted-foreground">Componente em desenvolvimento...</p>
          </div>
          <div className="bg-card p-6 rounded-lg border border-border">
            <h2 className="text-lg font-semibold mb-4">Gráfico de Receita</h2>
            <p className="text-muted-foreground">Componente em desenvolvimento...</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
