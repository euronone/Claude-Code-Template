import { create } from "zustand";

type AgentOnlineStatus = "online" | "away" | "offline";

const STORAGE_KEY = "agent_status";

function getPersistedStatus(): AgentOnlineStatus {
  if (typeof window === "undefined") return "online";
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "online" || stored === "away" || stored === "offline") {
    return stored;
  }
  return "online";
}

interface AgentStatusState {
  status: AgentOnlineStatus;
  setStatus: (status: AgentOnlineStatus) => void;
}

export const useAgentStatusStore = create<AgentStatusState>((set) => ({
  status: getPersistedStatus(),

  setStatus: (status) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, status);
    }
    set({ status });
  },
}));
