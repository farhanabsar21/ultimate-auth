import { api } from "./axios";
import type { ApiResponse } from "../auth/auth.types";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  isEmailVerified: boolean;
  isActive: boolean;
  roles: string[];
  permissions: string[];
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
};

export async function getUsersRequest() {
  const response = await api.get<ApiResponse<{ users: AdminUser[] }>>("/users");
  return response.data;
}

export async function deactivateUserRequest(userId: string) {
  const response = await api.delete<ApiResponse<null>>(`/users/${userId}`);
  return response.data;
}
