import { Request, Response, NextFunction } from "express";
import itineraryService from "./itinerary.service";

class ItineraryController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const itinerary = await itineraryService.createItinerary(
        Number(req.params.tripId),
        req.userId!,
        req.body
      );

      res.status(201).json({ data: itinerary });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const itineraries = await itineraryService.getItineraries(
        Number(req.params.tripId),
        req.userId!
      );

      res.status(200).json({ data: itineraries });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const itinerary = await itineraryService.getItinerary(
        Number(req.params.tripId),
        Number(req.params.itineraryId),
        req.userId!
      );

      res.status(200).json({ data: itinerary });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const itinerary = await itineraryService.updateItinerary(
        Number(req.params.tripId),
        Number(req.params.itineraryId),
        req.userId!,
        req.body
      );

      res.status(200).json({ data: itinerary });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await itineraryService.deleteItinerary(
        Number(req.params.tripId),
        Number(req.params.itineraryId),
        req.userId!
      );

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new ItineraryController();