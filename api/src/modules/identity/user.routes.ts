import { Router } from "express";

import userController from "./user.controller.ts";

export const adminUserRouter = Router();

// TODO(UC-014): require an authenticated ADMIN session before mounting these
// routes. They are intentionally unguarded while the dashboard is being built.
adminUserRouter.get("/", userController.listUsers);
adminUserRouter.patch("/:userId/role", userController.changeRole);
