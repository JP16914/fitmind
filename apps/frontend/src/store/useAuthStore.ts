import { create } from "zustand";

type AuthState = {
  accessToken?: string;
  setAccessToken: (t?: string) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: undefined,
  setAccessToken: (t) => set({ accessToken: t })
}));