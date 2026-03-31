import { api } from "./axios";
import type {
  ApiResponse,
  ForgotPasswordInput,
  LoginInput,
  LoginResponse,
  RegisterInput,
  ResetPasswordInput,
  User,
} from "../auth/auth.types";

export async function registerRequest(input: RegisterInput) {
  const response = await api.post<ApiResponse<{ user: User }>>(
    "/auth/register",
    input,
  );

  return response.data;
}

export async function loginRequest(input: LoginInput) {
  const response = await api.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    input,
  );

  return response.data;
}

export async function logoutRequest() {
  const response = await api.post<ApiResponse<null>>("/auth/logout");

  return response.data;
}

export async function refreshRequest() {
  const response =
    await api.post<ApiResponse<{ accessToken: string }>>("/auth/refresh");

  return response.data;
}

export async function meRequest(accessToken: string) {
  const response = await api.get<ApiResponse<{ user: User }>>("/auth/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response.data;
}

export async function forgotPasswordRequest(input: ForgotPasswordInput) {
  const response = await api.post<ApiResponse<null>>(
    "/auth/forgot-password",
    input,
  );

  return response.data;
}

export async function resetPasswordRequest(input: ResetPasswordInput) {
  const response = await api.post<ApiResponse<null>>(
    "/auth/reset-password",
    input,
  );

  return response.data;
}

export async function verifyEmailRequest(token: string) {
  const response = await api.post<ApiResponse<null>>("/auth/verify-email", {
    token,
  });

  return response.data;
}

export async function resendVerificationRequest(email: string) {
  const response = await api.post<ApiResponse<null>>(
    "/auth/resend-verification",
    { email },
  );

  return response.data;
}
