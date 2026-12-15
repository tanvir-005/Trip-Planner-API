import { Router } from "express";
import authenticate from "../../middleware/auth.middleware.js";
import validate from "../../middleware/validate.middleware.js";
import weatherController from "./weather.controller.js";
import {
  tripIdParamSchema,
  weatherQuerySchema,
} from "../../utils/validation.js";

const router = Router({ mergeParams: true });

router.use(authenticate);

router.get(
  "/",
  validate(tripIdParamSchema, "params"),
  validate(weatherQuerySchema, "query"),
  weatherController.getWeather
);

export default router;
