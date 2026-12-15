import type { Request, Response, NextFunction } from "express";
import weatherService from "./weather.service.js";

class WeatherController {
  getWeather = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const tripId = Number(req.params.tripId);
      const location = String(req.query.location ?? "");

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
