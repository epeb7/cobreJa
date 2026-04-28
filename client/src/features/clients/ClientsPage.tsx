import { useEffect, useState } from 'react';
import { AppLayout } from '@/components/layout';
import { useClientStore } from '@/stores';
import { formatCurrency, formatDate, formatWhatsApp } from '@/lib/utils';
import { Plus, Search, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CreateClientModal } from '@/components/modals';

export function ClientsPage() {
  const { clients, fetchClients, searchClients } = useClientStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredClients, setFilteredClients] = useState(clients);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchClients();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredClients(searchClients(searchQuery));
    } else {
      setFilteredClients(clients);
    }
  }, [searchQuery, clients]);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Clientes</h1>
            <p className="text-muted-foreground mt-2">Gerencie seus clientes e histórico</p>
          </div>
          <Button className="gap-2" onClick={() => setModalOpen(true)}>
            <Plus size={20} />
            Novo Cliente
          </Button>
          <CreateClientModal open={modalOpen} onOpenChange={setModalOpen} />
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome, WhatsApp ou email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map(client => (
            <div
              key={client.id}
              className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors"
            >
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-foreground">{client.name}</h3>
                  <p className="text-sm text-muted-foreground">{formatWhatsApp(client.whatsapp)}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Devido</p>
                    <p className="font-semibold text-red-500">{formatCurrency(client.totalDue)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Pago</p>
                    <p className="font-semibold text-emerald-500">{formatCurrency(client.totalPaid)}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    client.status === 'ON_TIME'
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                      : 'bg-red-500/20 text-red-700 dark:text-red-400'
                  }`}>
                    {client.status === 'ON_TIME' ? 'Em Dia' : 'Atrasado'}
                  </span>
                  <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                    <MessageCircle size={18} className="text-primary" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhum cliente encontrado</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
