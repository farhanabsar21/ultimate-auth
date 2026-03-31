export type AdminUserDto = {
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

export type UpdateUserInput = {
  roleIds?: string[];
  isActive?: boolean;
};
