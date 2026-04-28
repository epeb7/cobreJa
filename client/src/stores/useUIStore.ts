import { create } from 'zustand';

interface UIStore {
  sidebarOpen: boolean;
  darkMode: boolean;
  activeModal: string | null;
  
  toggleSidebar: () => void;
  toggleDarkMode: () => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIStore>(set => ({
  sidebarOpen: true,
  darkMode: true,
  activeModal: null,

  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
  toggleDarkMode: () => set(state => ({ darkMode: !state.darkMode })),
  openModal: (modalId: string) => set({ activeModal: modalId }),
  closeModal: () => set({ activeModal: null }),
}));
