import { create } from 'zustand';
import { Client, CreateClientInput, UpdateClientInput, UUID } from '@/types';
import { mockClients } from '@/mock';
import { simulateApiDelay, generateId } from '@/lib/utils';

interface ClientStore {
  clients: Client[];
  loading: boolean;
  error: string | null;
  
  fetchClients: () => Promise<void>;
  getClientById: (id: UUID) => Client | undefined;
  createClient: (input: CreateClientInput) => Promise<Client>;
  updateClient: (input: UpdateClientInput) => Promise<Client>;
  deleteClient: (id: UUID) => Promise<void>;
  searchClients: (query: string) => Client[];
}

export const useClientStore = create<ClientStore>((set, get) => ({
  clients: mockClients,
  loading: false,
  error: null,

  fetchClients: async () => {
    set({ loading: true, error: null });
    try {
      await simulateApiDelay(400);
      set({ clients: mockClients, loading: false });
    } catch (error) {
      set({ error: 'Erro ao buscar clientes', loading: false });
    }
  },

  getClientById: (id: UUID) => {
    return get().clients.find(client => client.id === id);
  },

  createClient: async (input: CreateClientInput) => {
    await simulateApiDelay(300);
    const newClient: Client = {
      id: generateId() as UUID,
      ...input,
      createdAt: new Date(),
      updatedAt: new Date(),
      totalDue: 0,
      totalPaid: 0,
      status: 'ON_TIME',
    };
    set(state => ({
      clients: [...state.clients, newClient],
    }));
    return newClient;
  },

  updateClient: async (input: UpdateClientInput) => {
    await simulateApiDelay(300);
    const updated = get().clients.map(client =>
      client.id === input.id
        ? { ...client, ...input, updatedAt: new Date() }
        : client
    );
    set({ clients: updated });
    return updated.find(c => c.id === input.id)!;
  },

  deleteClient: async (id: UUID) => {
    await simulateApiDelay(300);
    set(state => ({
      clients: state.clients.filter(client => client.id !== id),
    }));
  },

  searchClients: (query: string) => {
    const lowerQuery = query.toLowerCase();
    return get().clients.filter(
      client =>
        client.name.toLowerCase().includes(lowerQuery) ||
        client.whatsapp.includes(query) ||
        client.email?.toLowerCase().includes(lowerQuery)
    );
  },
}));
