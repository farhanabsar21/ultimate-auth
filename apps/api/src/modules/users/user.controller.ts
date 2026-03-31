import { Request, Response } from "express";
import * as userService from "./user.service";

export async function listUsers(req: Request, res: Response) {
  const users = await userService.listUsers();

  return res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    data: {
      users,
    },
  });
}

export async function getUserById(req: Request, res: Response) {
  const user = await userService.getUserById(req.params.userId as string);

  return res.status(200).json({
    success: true,
    message: "User fetched successfully",
    data: {
      user,
    },
  });
}

export async function updateUser(req: Request, res: Response) {
  const user = await userService.updateUser(
    req.params.userId as string,
    req.body,
  );

  return res.status(200).json({
    success: true,
    message: "User updated successfully",
    data: {
      user,
    },
  });
}

export async function deactivateUser(req: Request, res: Response) {
  await userService.deactivateUser(req.params.userId as string);

  return res.status(200).json({
    success: true,
    message: "User deactivated successfully",
    data: null,
  });
}
