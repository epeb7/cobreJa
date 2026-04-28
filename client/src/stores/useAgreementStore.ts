import { create } from 'zustand';
import { Agreement, CreateAgreementInput, AgreementStatus, UUID } from '@/types';
import { mockAgreements } from '@/mock';
import { simulateApiDelay } from '@/lib/utils';

interface AgreementStore {
  agreements: Agreement[];
  loading: boolean;
  error: string | null;
  
  fetchAgreements: () => Promise<void>;
  getAgreementById: (id: UUID) => Agreement | undefined;
  createAgreement: (input: CreateAgreementInput) => Promise<Agreement>;
  updateAgreementStatus: (id: UUID, status: AgreementStatus) => Promise<void>;
  getAgreementsByClient: (clientId: UUID) => Agreement[];
}

export const useAgreementStore = create<AgreementStore>((set, get) => ({
  agreements: mockAgreements,
  loading: false,
  error: null,

  fetchAgreements: async () => {
    set({ loading: true, error: null });
    try {
      await simulateApiDelay(400);
      set({ agreements: mockAgreements, loading: false });
    } catch (error) {
      set({ error: 'Erro ao buscar acordos', loading: false });
    }
  },

  getAgreementById: (id: UUID) => {
    return get().agreements.find(agreement => agreement.id === id);
  },

  createAgreement: async (input: CreateAgreementInput) => {
    await simulateApiDelay(300);
    // Implementação simplificada
    return mockAgreements[0];
  },

  updateAgreementStatus: async (id: UUID, status: AgreementStatus) => {
    await simulateApiDelay(300);
    set(state => ({
      agreements: state.agreements.map(agreement =>
        agreement.id === id ? { ...agreement, status } : agreement
      ),
    }));
  },

  getAgreementsByClient: (clientId: UUID) => {
    return get().agreements.filter(agreement => agreement.clientId === clientId);
  },
}));
