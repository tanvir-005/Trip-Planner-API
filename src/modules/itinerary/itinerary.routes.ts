import { Router } from "express";
import itineraryController from "./itinerary.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import {
  createItinerarySchema,
  updateItinerarySchema,
} from "./itinerary.validation";

const router = Router({ mergeParams: true });

router.use(authenticate);

router.post(
  "/",
  validate(createItinerarySchema),
  itineraryController.create
);

router.get("/", itineraryController.getAll);

router.get("/:itineraryId", itineraryController.getOne);

router.patch(
  "/:itineraryId",
  validate(updateItinerarySchema),
  itineraryController.update
);

router.delete("/:itineraryId", itineraryController.delete);

export default router;