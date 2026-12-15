import { Router } from "express";
import destinationController from "./destination.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import {
  createDestinationSchema,
  updateDestinationSchema,
} from "./destination.validation";
import {
  tripIdParamSchema,
  destinationIdParamSchema,
} from "../../utils/validation";

const router = Router({ mergeParams: true });

router.use(authenticate);

router.use(validate(tripIdParamSchema, "params"));

router.post(
  "/",
  validate(createDestinationSchema),
  destinationController.create
);

router.get("/", destinationController.getAll);

router.get(
  "/:destinationId",
  validate(destinationIdParamSchema, "params"),
  destinationController.getOne
);

router.patch(
  "/:destinationId",
  validate(destinationIdParamSchema, "params"),
  validate(updateDestinationSchema),
  destinationController.update
);

router.delete(
  "/:destinationId",
  validate(destinationIdParamSchema, "params"),
  destinationController.delete
);

export default router;
