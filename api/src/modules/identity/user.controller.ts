import { randomUUID } from "node:crypto";
import type { Request, Response } from "express";

import userService from "./user.service.ts";

function sendError(
  res: Response,
  status: number,
  code: string,
  message: string
) {
  res.status(status).json({
    error: {
      code,
      message,
      requestId: `req_${randomUUID()}`,
    },
  });
}

const listUsers = async (_req: Request, res: Response) => {
  const users = await userService.listUsers();
  res.json({ data: users });
};

const changeRole = async (req: Request, res: Response) => {
  const userId = req.params.userId;
  if (typeof userId !== "string") {
    sendError(res, 400, "INVALID_REQUEST", "Invalid user id.");
    return;
  }

  const result = await userService.changeRole(userId, req.body?.role);

  if (result.status === "invalid_role") {
    sendError(
      res,
      400,
      "VALIDATION_ERROR",
      "Role must be PASSENGER, OPERATOR, or ADMIN."
    );
    return;
  }

  if (result.status === "not_found") {
    sendError(res, 404, "NOT_FOUND", "User not found.");
    return;
  }

  res.json({ data: result.user });
};

export default {
  listUsers,
  changeRole,
};
