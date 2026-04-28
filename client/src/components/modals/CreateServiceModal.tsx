import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useServiceStore } from '@/stores';
import { SERVICE_CATEGORIES, ServiceCategory } from '@/types';
import { toast } from 'sonner';

interface CreateServiceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateServiceModal({ open, onOpenChange }: CreateServiceModalProps) {
  const { createService } = useServiceStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    defaultValue: '',
    category: 'OTHER' as ServiceCategory,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.defaultValue) {
      toast.error('Nome e Valor são obrigatórios');
      return;
    }

    setLoading(true);
    try {
      await createService({
        name: formData.name,
        description: formData.description || undefined,
        defaultValue: parseFloat(formData.defaultValue),
        category: formData.category,
      });
      
      toast.success('Serviço criado com sucesso!');
      setFormData({
        name: '',
        description: '',
        defaultValue: '',
        category: 'OTHER',
      });
      onOpenChange(false);
    } catch (error) {
      toast.error('Erro ao criar serviço');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Novo Serviço</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Nome *</label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex: Instalação Elétrica"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Descrição</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Descreva o serviço..."
              className="w-full mt-1 px-3 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Valor Padrão (R$) *</label>
            <Input
              name="defaultValue"
              type="number"
              step="0.01"
              value={formData.defaultValue}
              onChange={handleChange}
              placeholder="500.00"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Categoria</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {Object.entries(SERVICE_CATEGORIES).map(([key, value]) => (
                <option key={key} value={key}>
                  {value}
                </option>
              ))}
            </select>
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
              {loading ? 'Criando...' : 'Criar Serviço'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
