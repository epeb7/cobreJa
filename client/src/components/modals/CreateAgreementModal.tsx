import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAgreementStore, useClientStore, useServiceStore } from '@/stores';
import { toast } from 'sonner';

interface CreateAgreementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateAgreementModal({ open, onOpenChange }: CreateAgreementModalProps) {
  const { createAgreement } = useAgreementStore();
  const { clients } = useClientStore();
  const { services } = useServiceStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    clientId: '',
    serviceId: '',
    totalValue: '',
    numberOfInstallments: '3',
    firstInstallmentDate: new Date().toISOString().split('T')[0],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.clientId || !formData.serviceId || !formData.totalValue) {
      toast.error('Cliente, Serviço e Valor são obrigatórios');
      return;
    }

    setLoading(true);
    try {
      await createAgreement({
        clientId: formData.clientId as any,
        serviceId: formData.serviceId as any,
        totalValue: parseFloat(formData.totalValue),
        numberOfInstallments: parseInt(formData.numberOfInstallments),
        firstInstallmentDate: new Date(formData.firstInstallmentDate),
      });
      
      toast.success('Acordo criado com sucesso!');
      setFormData({
        clientId: '',
        serviceId: '',
        totalValue: '',
        numberOfInstallments: '3',
        firstInstallmentDate: new Date().toISOString().split('T')[0],
      });
      onOpenChange(false);
    } catch (error) {
      toast.error('Erro ao criar acordo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Novo Acordo de Pagamento</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Cliente *</label>
            <select
              name="clientId"
              value={formData.clientId}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Selecione um cliente</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Serviço *</label>
            <select
              name="serviceId"
              value={formData.serviceId}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Selecione um serviço</option>
              {services.map(service => (
                <option key={service.id} value={service.id}>
                  {service.name} - R$ {service.defaultValue.toFixed(2)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Valor Total *</label>
            <Input
              name="totalValue"
              type="number"
              step="0.01"
              value={formData.totalValue}
              onChange={handleChange}
              placeholder="1000.00"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Número de Parcelas</label>
            <Input
              name="numberOfInstallments"
              type="number"
              min="1"
              max="24"
              value={formData.numberOfInstallments}
              onChange={handleChange}
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Data da Primeira Parcela</label>
            <Input
              name="firstInstallmentDate"
              type="date"
              value={formData.firstInstallmentDate}
              onChange={handleChange}
              className="mt-1"
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Criando...' : 'Criar Acordo'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
