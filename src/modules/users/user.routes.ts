import { Router } from "express";
import userController from "./user.controller";
import validate from "../../middleware/validate.middleware";
import authenticate from "../../middleware/auth.middleware";
import { updateUserSchema } from "./user.validation";

const router = Router();

router.use(authenticate);

router.get("/me", userController.getCurrentUser);

router.patch(
  "/me",
  validate(updateUserSchema),
  userController.updateCurrentUser
);

export default router;