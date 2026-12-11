import { Request, Response, NextFunction } from "express";
import destinationService from "./destination.service";

class DestinationController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const destination = await destinationService.createDestination(
        Number(req.params.tripId),
        req.userId!,
        req.body
      );

      res.status(201).json({ data: destination });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const destinations = await destinationService.getDestinations(
        Number(req.params.tripId),
        req.userId!
      );

      res.status(200).json({ data: destinations });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const destination = await destinationService.getDestination(
        Number(req.params.tripId),
        Number(req.params.destinationId),
        req.userId!
      );

      res.status(200).json({ data: destination });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const destination = await destinationService.updateDestination(
        Number(req.params.tripId),
        Number(req.params.destinationId),
        req.userId!,
        req.body
      );

      res.status(200).json({ data: destination });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await destinationService.deleteDestination(
        Number(req.params.tripId),
        Number(req.params.destinationId),
        req.userId!
      );

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new DestinationController();