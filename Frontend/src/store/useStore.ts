import { create } from "zustand";

export const useStore = create((set) => ({
  selectedVillage: null,
  setVillage: (v: any) => set({ selectedVillage: v }),
}));