import { Router } from "express";
import userController from "./user.controller";
import validate from "../../middleware/validate.middleware";
import authenticate from "../../middleware/auth.middleware";
import { createUserSchema } from "./user.validation";

const router = Router();

router.post("/", validate(createUserSchema), userController.createUser);

router.get("/me", authenticate, userController.getCurrentUser);

export default router;