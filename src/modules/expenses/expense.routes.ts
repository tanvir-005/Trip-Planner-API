import { Router } from "express";
import expenseController from "./expense.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import {
  createExpenseSchema,
  updateExpenseSchema,
} from "./expense.validation";
import {
  tripIdParamSchema,
  expenseIdParamSchema,
} from "../../utils/validation";

const router = Router({ mergeParams: true });

router.use(authenticate);
router.use(validate(tripIdParamSchema, "params"));

router.post(
  "/",
  validate(createExpenseSchema),
  expenseController.create
);

router.get("/", expenseController.getAll);

router.get(
  "/:expenseId",
  validate(expenseIdParamSchema, "params"),
  expenseController.getOne
);

router.patch(
  "/:expenseId",
  validate(expenseIdParamSchema, "params"),
  validate(updateExpenseSchema),
  expenseController.update
);

router.delete(
  "/:expenseId",
  validate(expenseIdParamSchema, "params"),
  expenseController.delete
);

export default router;
