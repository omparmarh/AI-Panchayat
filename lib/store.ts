import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserRole = "resident" | "secretary" | "treasurer" | "chairman" | "vendor" | "pramukh";
export type Lang = "en" | "hi";

export interface User {
  id: string;
  name: string;
  phone: string;
  flatNumber: string | null;
  role: UserRole;
  societyId: string | null;
  langPref: Lang;
}

interface AppState {
  user: User | null;
  lang: Lang;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User) => void;
  setLang: (lang: Lang) => void;
  setIsLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  lang: "en",
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => {
    set({ user, isAuthenticated: true, lang: user.langPref });
    AsyncStorage.setItem("user", JSON.stringify(user));
  },

  setLang: (lang) => set({ lang }),
  setIsLoading: (isLoading) => set({ isLoading }),

  logout: () => {
    set({ user: null, isAuthenticated: false });
    AsyncStorage.removeItem("user");
  },
}));
