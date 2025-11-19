import { authUsesCases } from "@/src/config/dependencies";
import { User } from "@/src/domain/entities/user";
import { AuthStatus } from "@/src/infrastructure/interfaces/auth.status";
import { create } from "zustand";

export interface AuthError {
  message: string;
  messages: string[];
  statusCode: number;
}

interface AuthState {
  token?: string;
  user?: User;
  status: AuthStatus;

  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: AuthError }>;
  checkStatus: () => Promise<boolean>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  status: "checking",
  token: undefined,
  user: undefined,

  login: async (email, password) => {
    const result = await authUsesCases.login(email, password);

    if (!result.success) {
      set({
        status: "unauthenticated",
        user: undefined,
        token: undefined,
      });
      return { success: false, error: result.error };
    }

    set({
      status: "authenticated",
      user: result.data.user,
      token: result.data.token,
    });

    return { success: true };
  },

  checkStatus: async () => {
    const resp = await authUsesCases.checkStatus();

    if (!resp) {
      set({ status: "unauthenticated", user: undefined, token: undefined });
      return false;
    }
    set({ status: "authenticated", user: resp.user, token: resp.token });
    return true;
  },

  logout: async () => {
    await authUsesCases.logout();
    set({
      status: "unauthenticated",
      user: undefined,
      token: undefined,
    });
  },
}));
