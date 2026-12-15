import { Router } from "express";
import itineraryController from "./itinerary.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import {
  createItinerarySchema,
  updateItinerarySchema,
} from "./itinerary.validation";
import {
  tripIdParamSchema,
  itineraryIdParamSchema,
} from "../../utils/validation";

const router = Router({ mergeParams: true });

router.use(authenticate);
router.use(validate(tripIdParamSchema, "params"));

router.post(
  "/",
  validate(createItinerarySchema),
  itineraryController.create
);

router.get("/", itineraryController.getAll);

router.get(
  "/:itineraryId",
  validate(itineraryIdParamSchema, "params"),
  itineraryController.getOne
);

router.patch(
  "/:itineraryId",
  validate(itineraryIdParamSchema, "params"),
  validate(updateItinerarySchema),
  itineraryController.update
);

router.delete(
  "/:itineraryId",
  validate(itineraryIdParamSchema, "params"),
  itineraryController.delete
);

export default router;
