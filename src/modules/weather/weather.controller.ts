import type { Request, Response, NextFunction } from "express";
import AppError from "../../utils/app-error.js";
import weatherService from "./weather.service.js";

class WeatherController {
  getWeather = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const tripId = Number(req.params.tripId);
      const location =
        typeof req.query.location === "string"
          ? req.query.location
          : "";

      if (!Number.isInteger(tripId) || tripId < 1) {
        throw new AppError("Invalid trip ID", 400);
      }

      const weather = await weatherService.getWeather(
        tripId,
        req.userId!,
        location
      );

      res.status(200).json(weather);
    } catch (error) {
      next(error);
    }
  };
}

export default new WeatherController();