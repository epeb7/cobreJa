import { create } from 'zustand';
import { Service, CreateServiceInput, UpdateServiceInput, UUID } from '@/types';
import { mockServices } from '@/mock';
import { simulateApiDelay, generateId } from '@/lib/utils';

interface ServiceStore {
  services: Service[];
  loading: boolean;
  error: string | null;
  
  fetchServices: () => Promise<void>;
  getServiceById: (id: UUID) => Service | undefined;
  createService: (input: CreateServiceInput) => Promise<Service>;
  updateService: (input: UpdateServiceInput) => Promise<Service>;
  deleteService: (id: UUID) => Promise<void>;
}

export const useServiceStore = create<ServiceStore>((set, get) => ({
  services: mockServices,
  loading: false,
  error: null,

  fetchServices: async () => {
    set({ loading: true, error: null });
    try {
      await simulateApiDelay(400);
      set({ services: mockServices, loading: false });
    } catch (error) {
      set({ error: 'Erro ao buscar serviços', loading: false });
    }
  },

  getServiceById: (id: UUID) => {
    return get().services.find(service => service.id === id);
  },

  createService: async (input: CreateServiceInput) => {
    await simulateApiDelay(300);
    const newService: Service = {
      id: generateId() as UUID,
      ...input,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set(state => ({
      services: [...state.services, newService],
    }));
    return newService;
  },

  updateService: async (input: UpdateServiceInput) => {
    await simulateApiDelay(300);
    const updated = get().services.map(service =>
      service.id === input.id
        ? { ...service, ...input, updatedAt: new Date() }
        : service
    );
    set({ services: updated });
    return updated.find(s => s.id === input.id)!;
  },

  deleteService: async (id: UUID) => {
    await simulateApiDelay(300);
    set(state => ({
      services: state.services.filter(service => service.id !== id),
    }));
  },
}));
