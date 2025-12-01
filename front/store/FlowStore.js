import { create } from "zustand";

export const useFlowStore = create((set) => ({
  flow: [],
  setFlow: (data) => set({ flow: data }),
}));
