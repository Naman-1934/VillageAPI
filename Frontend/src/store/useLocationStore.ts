import { create } from "zustand";

interface LocationState {
  state: string;
  district: string;
  subdistrict: string;
  setState: (s: string) => void;
  setDistrict: (d: string) => void;
  setSubdistrict: (s: string) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  state: "",
  district: "",
  subdistrict: "",
  setState: (s) => set({ state: s }),
  setDistrict: (d) => set({ district: d }),
  setSubdistrict: (s) => set({ subdistrict: s }),
}));