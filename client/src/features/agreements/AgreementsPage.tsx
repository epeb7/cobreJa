import { useEffect, useState } from 'react';
import { AppLayout } from '@/components/layout';
import { StatusBadge } from '@/components/shared';
import { useAgreementStore, useClientStore } from '@/stores';
import { formatCurrency, formatDate, calculateDaysOverdue } from '@/lib/utils';
import { Plus, MessageCircle, Edit2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CreateAgreementModal } from '@/components/modals';

export function AgreementsPage() {
  const { agreements, fetchAgreements } = useAgreementStore();
  const { clients } = useClientStore();
  const [filter, setFilter] = useState<'all' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'>('all');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchAgreements();
  }, []);

  const getClientName = (clientId: string) => {
    return clients.find(c => c.id === clientId)?.name || 'Cliente desconhecido';
  };

  const filteredAgreements = agreements.filter(agreement => {
    if (filter === 'all') return true;
    return agreement.status === filter;
  });

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Acordos de Pagamento</h1>
            <p className="text-muted-foreground mt-2">Gerencie parcelamentos e lembretes</p>
          </div>
          <Button className="gap-2" onClick={() => setModalOpen(true)}>
            <Plus size={20} />
            Novo Acordo
          </Button>
          <CreateAgreementModal open={modalOpen} onOpenChange={setModalOpen} />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 border-b border-border">
          {(['all', 'ACTIVE', 'COMPLETED', 'CANCELLED'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                filter === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab === 'all' && 'Todos'}
              {tab === 'ACTIVE' && 'Ativos'}
              {tab === 'COMPLETED' && 'Concluídos'}
              {tab === 'CANCELLED' && 'Cancelados'}
            </button>
          ))}
        </div>

        {/* Agreements Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Cliente</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Serviço</th>
                <th className="text-right py-3 px-4 font-semibold text-foreground">Valor</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Parcelas</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Vencimento</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredAgreements.map(agreement => (
                <tr key={agreement.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                  <td className="py-3 px-4 text-foreground">{getClientName(agreement.clientId)}</td>
                  <td className="py-3 px-4 text-foreground">Serviço</td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">
                    {formatCurrency(agreement.totalValue)}
                  </td>
                  <td className="py-3 px-4 text-foreground">
                    {agreement.installmentsPaid}/{agreement.numberOfInstallments}
                  </td>
                  <td className="py-3 px-4 text-foreground">
                    {formatDate(agreement.firstInstallmentDate)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      agreement.status === 'ACTIVE'
                        ? 'bg-blue-500/20 text-blue-700 dark:text-blue-400'
                        : agreement.status === 'COMPLETED'
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                        : 'bg-red-500/20 text-red-700 dark:text-red-400'
                    }`}>
                      {agreement.status === 'ACTIVE' && 'Ativo'}
                      {agreement.status === 'COMPLETED' && 'Concluído'}
                      {agreement.status === 'CANCELLED' && 'Cancelado'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1 hover:bg-accent rounded transition-colors">
                        <MessageCircle size={18} className="text-primary" />
                      </button>
                      <button className="p-1 hover:bg-accent rounded transition-colors">
                        <Edit2 size={18} className="text-muted-foreground" />
                      </button>
                      <button className="p-1 hover:bg-accent rounded transition-colors">
                        <Trash2 size={18} className="text-destructive" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAgreements.length === 0 && (
          <div className="text-center py-12 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground">Nenhum acordo encontrado</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
