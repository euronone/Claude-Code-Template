import { create } from "zustand";

interface UIState {
  sidebarOpen: boolean;
  copilotPanelOpen: boolean;
  activeModal: string | null;

  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleCopilot: () => void;
  setCopilotPanelOpen: (open: boolean) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  copilotPanelOpen: false,
  activeModal: null,

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleCopilot: () => set((state) => ({ copilotPanelOpen: !state.copilotPanelOpen })),
  setCopilotPanelOpen: (open) => set({ copilotPanelOpen: open }),
  openModal: (modalId) => set({ activeModal: modalId }),
  closeModal: () => set({ activeModal: null }),
}));
