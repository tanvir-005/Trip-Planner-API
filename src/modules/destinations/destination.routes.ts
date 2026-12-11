import { Router } from "express";
import destinationController from "./destination.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import {
  createDestinationSchema,
  updateDestinationSchema,
} from "./destination.validation";

const router = Router({ mergeParams: true });

router.use(authenticate);

router.post(
  "/",
  validate(createDestinationSchema),
  destinationController.create
);

router.get("/", destinationController.getAll);

router.get("/:destinationId", destinationController.getOne);

router.patch(
  "/:destinationId",
  validate(updateDestinationSchema),
  destinationController.update
);

router.delete("/:destinationId", destinationController.delete);

export default router;