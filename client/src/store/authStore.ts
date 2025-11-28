// src/store/authStore.ts
import { create } from "zustand";

type User = { id: string; name: string; email: string } | null;

interface AuthState {
  user: User;
  token: string | null;
  // RENAMED: 'login' changed to 'setUser'
  setUser: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem("user") || "null"),
  token: localStorage.getItem("token") || null,

  // RENAMED and updated implementation order to (user, token)
  setUser: (user, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({ user: null, token: null });
  }
}));