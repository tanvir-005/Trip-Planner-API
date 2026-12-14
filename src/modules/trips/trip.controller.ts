import { Request, Response, NextFunction } from "express";
import tripService from "./trip.container";

class TripController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const trip = await tripService.createTrip(req.body, req.userId!);
      res.status(201).json({ data: trip });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const trips = await tripService.getTrips(req.userId!);
      res.status(200).json({ data: trips });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const trip = await tripService.getTrip(
        Number(req.params.id),
        req.userId!
      );
      res.status(200).json({ data: trip });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const trip = await tripService.updateTrip(
        Number(req.params.id),
        req.userId!,
        req.body
      );
      res.status(200).json({ data: trip });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await tripService.deleteTrip(
        Number(req.params.id),
        req.userId!
      );
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new TripController();