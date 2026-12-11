import { Router } from "express";
import userController from "./user.controller";
import validate from "../../middleware/validate.middleware";
import { createUserSchema } from "./user.validation";

const router = Router();

router.post("/", validate(createUserSchema), userController.createUser);
router.get("/:id", userController.getUserById);

export default router;