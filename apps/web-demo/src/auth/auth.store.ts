import { create } from "zustand";
import {
  forgotPasswordRequest,
  loginRequest,
  logoutRequest,
  meRequest,
  refreshRequest,
  registerRequest,
  resendVerificationRequest,
  resetPasswordRequest,
  verifyEmailRequest,
} from "../api/auth.api";
import type {
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  User,
} from "./auth.types";

type AuthState = {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  register: (input: RegisterInput) => Promise<void>;
  login: (input: LoginInput) => Promise<void>;
  logout: () => Promise<void>;
  bootstrapAuth: () => Promise<void>;
  forgotPassword: (input: ForgotPasswordInput) => Promise<void>;
  resetPassword: (input: ResetPasswordInput) => Promise<void>;
  verifyEmail: (token: string) => Promise<void>;
  resendVerification: (email: string) => Promise<void>;
  clearError: () => void;
};

function getErrorMessage(error: unknown): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof (error as unknown).response?.data?.message === "string"
  ) {
    return (error as unknown).response.data.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong";
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  register: async (input) => {
    set({ isLoading: true, error: null });

    try {
      await registerRequest(input);
      set({ isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: getErrorMessage(error),
      });
      throw error;
    }
  },

  login: async (input) => {
    set({ isLoading: true, error: null });

    try {
      const response = await loginRequest(input);

      set({
        accessToken: response.data.accessToken,
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: getErrorMessage(error),
        isAuthenticated: false,
        user: null,
        accessToken: null,
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null });

    try {
      await logoutRequest();
    } finally {
      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  bootstrapAuth: async () => {
    set({ isLoading: true, error: null });

    try {
      const refreshResponse = await refreshRequest();
      const accessToken = refreshResponse.data.accessToken;
      const meResponse = await meRequest(accessToken);

      set({
        accessToken,
        user: meResponse.data.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch {
      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  },

  forgotPassword: async (input) => {
    set({ isLoading: true, error: null });

    try {
      await forgotPasswordRequest(input);
      set({ isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: getErrorMessage(error),
      });
      throw error;
    }
  },

  resetPassword: async (input) => {
    set({ isLoading: true, error: null });

    try {
      await resetPasswordRequest(input);
      set({ isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: getErrorMessage(error),
      });
      throw error;
    }
  },

  verifyEmail: async (token) => {
    set({ isLoading: true, error: null });

    try {
      await verifyEmailRequest(token);
      set({ isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: getErrorMessage(error),
      });
      throw error;
    }
  },

  resendVerification: async (email) => {
    set({ isLoading: true, error: null });

    try {
      await resendVerificationRequest(email);
      set({ isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: getErrorMessage(error),
      });
      throw error;
    }
  },
}));
