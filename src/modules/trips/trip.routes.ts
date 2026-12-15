
import { Router } from "express";
import tripController from "./trip.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import { createTripSchema, updateTripSchema } from "./trip.validation";
import {
  idParamSchema,
  tripIdParamSchema,
  budgetQuerySchema,
} from "../../utils/validation";
import destinationRoutes from "../destinations/destination.routes";
import itineraryRoutes from "../itinerary/itinerary.routes";
import expenseRoutes from "../expenses/expense.routes";
import budgetController from "../budget/budget.controller.js";
import weatherRoutes from "../weather/weather.routes.js";

const router = Router();

router.use(authenticate);

// Nested routes: validate the parent trip ID.
router.use(
  "/:tripId/itinerary",
  validate(tripIdParamSchema, "params"),
  itineraryRoutes
);

router.use(
  "/:tripId/destinations",
  validate(tripIdParamSchema, "params"),
  destinationRoutes
);

router.use(
  "/:tripId/expenses",
  validate(tripIdParamSchema, "params"),
  expenseRoutes
);

router.use(
  "/:tripId/weather",
  validate(tripIdParamSchema, "params"),
  weatherRoutes
);

// Trip routes
router.post("/", validate(createTripSchema), tripController.create);
router.get("/", tripController.getAll);

router.get(
  "/:id",
  validate(idParamSchema, "params"),
  tripController.getOne
);

router.patch(
  "/:id",
  validate(idParamSchema, "params"),
  validate(updateTripSchema),
  tripController.update
);

router.delete(
  "/:id",
  validate(idParamSchema, "params"),
  tripController.delete
);

// Budget summary
router.get(
  "/:tripId/summary",
  validate(tripIdParamSchema, "params"),
  validate(budgetQuerySchema, "query"),
  budgetController.getSummary
);

export default router;
