import { Router } from "express";
import authController from "./auth.controller";
import userController from "../users/user.controller";
import validate from "../../middleware/validate.middleware";
import { loginSchema } from "./auth.validation";
import { createUserSchema } from "../users/user.validation";

const router = Router();

router.post(
  "/register",
  validate(createUserSchema),
  userController.createUser
);

router.post(
  "/login",
  validate(loginSchema),
  authController.login
);

export default router;