import { useEffect, useState } from 'react';
import { AppLayout } from '@/components/layout';
import { useServiceStore } from '@/stores';
import { formatCurrency } from '@/lib/utils';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CreateServiceModal } from '@/components/modals';

export function ServicesPage() {
  const { services, fetchServices } = useServiceStore();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Serviços</h1>
            <p className="text-muted-foreground mt-2">Gerencie seus serviços e preços</p>
          </div>
          <Button className="gap-2" onClick={() => setModalOpen(true)}>
            <Plus size={20} />
            Novo Serviço
          </Button>
          <CreateServiceModal open={modalOpen} onOpenChange={setModalOpen} />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(service => (
            <div
              key={service.id}
              className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors"
            >
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                </div>

                <div className="bg-accent/30 rounded-lg p-3">
                  <p className="text-sm text-muted-foreground">Preço padrão</p>
                  <p className="text-2xl font-bold text-primary">{formatCurrency(service.defaultValue)}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Categoria</p>
                    <p className="font-medium text-foreground">{service.category}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <span className="inline-block px-2 py-1 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
                      Ativo
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                  <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                    <Edit2 size={18} className="text-muted-foreground" />
                  </button>
                  <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                    <Trash2 size={18} className="text-destructive" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {services.length === 0 && (
          <div className="text-center py-12 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground">Nenhum serviço cadastrado</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
