import { api } from "./axios";
import type { ApiResponse } from "../auth/auth.types";

export type SessionItem = {
  id: string;
  userAgent?: string;
  ipAddress?: string;
  createdAt: string;
  updatedAt: string;
  lastUsedAt?: string;
  expiresAt: string;
  isRevoked: boolean;
  isCurrent: boolean;
};

export async function getSessionsRequest() {
  const response =
    await api.get<ApiResponse<{ sessions: SessionItem[] }>>("/sessions");

  return response.data;
}

export async function revokeSessionRequest(sessionId: string) {
  const response = await api.delete<ApiResponse<null>>(
    `/sessions/${sessionId}`,
  );
  return response.data;
}

export async function revokeOtherSessionsRequest() {
  const response =
    await api.delete<ApiResponse<{ revokedCount: number }>>("/sessions/others");

  return response.data;
}
