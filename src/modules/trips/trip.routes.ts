import { Router } from "express";
import tripController from "./trip.controller";
import authenticate from "../../middleware/auth.middleware";
import validate from "../../middleware/validate.middleware";
import { createTripSchema, updateTripSchema } from "./trip.validation";

const router = Router();

router.use(authenticate);

router.post("/", validate(createTripSchema), tripController.create);
router.get("/", tripController.getAll);
router.get("/:id", tripController.getOne);
router.patch("/:id", validate(updateTripSchema), tripController.update);
router.delete("/:id", tripController.delete);

export default router;