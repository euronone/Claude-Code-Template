import { create } from "zustand";

interface ActiveCall {
  id: string;
  status: "ringing" | "connected" | "on_hold" | "ended";
  participant: string;
  startedAt: string;
  isMuted: boolean;
  isOnHold: boolean;
}

interface CallState {
  activeCall: ActiveCall | null;
  /** Elapsed seconds since call started. */
  duration: number;

  startCall: (call: Omit<ActiveCall, "isMuted" | "isOnHold">) => void;
  endCall: () => void;
  toggleMute: () => void;
  toggleHold: () => void;
  tick: () => void;
}

export const useCallStore = create<CallState>((set) => ({
  activeCall: null,
  duration: 0,

  startCall: (call) =>
    set({
      activeCall: { ...call, isMuted: false, isOnHold: false },
      duration: 0,
    }),

  endCall: () =>
    set({ activeCall: null, duration: 0 }),

  toggleMute: () =>
    set((state) => {
      if (!state.activeCall) return state;
      return {
        activeCall: { ...state.activeCall, isMuted: !state.activeCall.isMuted },
      };
    }),

  toggleHold: () =>
    set((state) => {
      if (!state.activeCall) return state;
      const isOnHold = !state.activeCall.isOnHold;
      return {
        activeCall: {
          ...state.activeCall,
          isOnHold,
          status: isOnHold ? "on_hold" : "connected",
        },
      };
    }),

  /** Increments the duration by 1 second. Called by an external interval. */
  tick: () =>
    set((state) => {
      if (!state.activeCall) return state;
      return { duration: state.duration + 1 };
    }),
}));
