import { Types } from "mongoose";
import { AuditLog } from "../../modules/audit-logs/audit-log.model";

type AuditLogInput = {
  userId?: string;
  action: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
};

export async function createAuditLog(input: AuditLogInput): Promise<void> {
  await AuditLog.create({
    userId: input.userId ? new Types.ObjectId(input.userId) : undefined,
    action: input.action,
    metadata: input.metadata,
    ipAddress: input.ipAddress,
    userAgent: input.userAgent,
  });
}
