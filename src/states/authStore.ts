import { create } from "zustand";

interface AuthState {
  isLoggedIn: boolean;
  user_id: string;
  isAuthReady: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  setUserId: (userId: string) => void;
  setIsAuthReady: (isAuthReady: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user_id: "",
  isAuthReady: false,
  setIsLoggedIn: (isLoggedIn) => set({ isLoggedIn }),
  setUserId: (user_id) => set({ user_id }),
  setIsAuthReady: (isAuthReady) => set({ isAuthReady }),
  clearAuth: () => set({ isLoggedIn: false, user_id: "", isAuthReady: true }),
}));
