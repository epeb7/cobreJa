import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useClientStore } from '@/stores';
import { toast } from 'sonner';
import { X } from 'lucide-react';

interface CreateClientModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateClientModal({ open, onOpenChange }: CreateClientModalProps) {
  const { createClient } = useClientStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    address: '',
    observations: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.whatsapp) {
      toast.error('Nome e WhatsApp são obrigatórios');
      return;
    }

    setLoading(true);
    try {
      await createClient({
        name: formData.name,
        whatsapp: formData.whatsapp,
        email: formData.email || undefined,
        address: formData.address || undefined,
        observations: formData.observations || undefined,
      });
      
      toast.success('Cliente criado com sucesso!');
      setFormData({ name: '', whatsapp: '', email: '', address: '', observations: '' });
      onOpenChange(false);
    } catch (error) {
      toast.error('Erro ao criar cliente');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Novo Cliente</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Nome *</label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="João Silva"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">WhatsApp *</label>
            <Input
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="11999999999"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Email</label>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="joao@example.com"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Endereço</label>
            <Input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Rua das Flores, 123"
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Observações</label>
            <Input
              name="observations"
              value={formData.observations}
              onChange={handleChange}
              placeholder="Notas adicionais..."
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
              {loading ? 'Criando...' : 'Criar Cliente'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
