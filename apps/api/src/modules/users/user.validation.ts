import { z } from "zod";

export const getUserByIdSchema = z.object({
  params: z.object({
    userId: z.string().min(1, "User ID is required"),
  }),
});

export const updateUserSchema = z.object({
  params: z.object({
    userId: z.string().min(1, "User ID is required"),
  }),
  body: z
    .object({
      roleIds: z.array(z.string().min(1)).optional(),
      isActive: z.boolean().optional(),
    })
    .refine(
      (data) => data.roleIds !== undefined || data.isActive !== undefined,
      {
        message: "At least one field must be provided",
      },
    ),
});

export const deactivateUserSchema = z.object({
  params: z.object({
    userId: z.string().min(1, "User ID is required"),
  }),
});
