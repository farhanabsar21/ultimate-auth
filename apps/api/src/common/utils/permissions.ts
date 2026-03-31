export const PERMISSIONS = {
  USER_READ: "user.read",
  USER_CREATE: "user.create",
  USER_UPDATE: "user.update",
  USER_DELETE: "user.delete",

  ROLE_READ: "role.read",
  ROLE_CREATE: "role.create",
  ROLE_UPDATE: "role.update",
  ROLE_DELETE: "role.delete",

  SESSION_READ: "session.read",
  SESSION_REVOKE: "session.revoke",

  ADMIN_ACCESS: "admin.access",
} as const;

export const ALL_PERMISSIONS = Object.values(PERMISSIONS);
