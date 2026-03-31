export type SessionDto = {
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
