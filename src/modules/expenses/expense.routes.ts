import { Router } from "express";
import expenseController from "./expense.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import {
  createExpenseSchema,
  updateExpenseSchema,
} from "./expense.validation";

const router = Router({ mergeParams: true });

router.use(authenticate);

router.post(
  "/",
  validate(createExpenseSchema),
  expenseController.create
);

router.get("/", expenseController.getAll);

router.get("/:expenseId", expenseController.getOne);

router.patch(
  "/:expenseId",
  validate(updateExpenseSchema),
  expenseController.update
);

router.delete("/:expenseId", expenseController.delete);

export default router;