import { Router } from "express";
import authenticate from "../../middleware/auth.middleware.js";
import weatherController from "./weather.controller.js";

const router = Router({ mergeParams: true });

router.use(authenticate);

router.get("/", weatherController.getWeather);

export default router;