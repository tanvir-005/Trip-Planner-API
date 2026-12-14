import { Router } from "express";
import tripController from "./trip.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import { createTripSchema, updateTripSchema } from "./trip.validation";
import destinationRoutes from "../destinations/destination.routes";
import itineraryRoutes from "../itinerary/itinerary.routes";
import expenseRoutes from "../expenses/expense.routes";
import budgetController from "../budget/budget.controller.js";
import weatherRoutes from "../weather/weather.routes.js";

const router = Router();

router.use(authenticate);
router.use("/:tripId/itinerary", itineraryRoutes);
router.use("/:tripId/destinations", destinationRoutes);
router.use("/:tripId/expenses", expenseRoutes);
router.use("/:tripId/weather", weatherRoutes);

router.post("/", validate(createTripSchema), tripController.create);
router.get("/", tripController.getAll);
router.get("/:id", tripController.getOne);
router.patch("/:id", validate(updateTripSchema), tripController.update);
router.delete("/:id", tripController.delete);
router.get("/:tripId/summary", budgetController.getSummary);

export default router;