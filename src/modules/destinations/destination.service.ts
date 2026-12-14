import destinationRepository from "./destination.repository";
import type {
  DestinationRepository,
  CreateDestinationData,
  UpdateDestinationData,
} from "./destination.repository.interface";

import tripService from "../trips/trip.container";
import type { TripService } from "../trips/trip.service";

import AppError from "../../utils/app-error";

export class DestinationService {
  constructor(
    private readonly repository: DestinationRepository,
    private readonly trips: Pick<TripService, "getTrip">
  ) {}

  async createDestination(
    tripId: number,
    userId: number,
    data: Omit<CreateDestinationData, "tripId">
  ) {
    await this.trips.getTrip(tripId, userId);

    return this.repository.create({
      ...data,
      tripId,
    });
  }

  async getDestinations(tripId: number, userId: number) {
    await this.trips.getTrip(tripId, userId);

    return this.repository.findAllByTrip(tripId);
  }

  async getDestination(
    tripId: number,
    destinationId: number,
    userId: number
  ) {
    await this.trips.getTrip(tripId, userId);

    const destination = await this.repository.findById(
      destinationId,
      tripId
    );

    if (!destination) {
      throw new AppError("Destination not found", 404);
    }

    return destination;
  }

  async updateDestination(
    tripId: number,
    destinationId: number,
    userId: number,
    data: UpdateDestinationData
  ) {
    await this.getDestination(tripId, destinationId, userId);

    const updatedDestination = await this.repository.update(
      destinationId,
      tripId,
      data
    );

    if (!updatedDestination) {
      throw new AppError("Destination not found", 404);
    }

    return updatedDestination;
  }

  async deleteDestination(
    tripId: number,
    destinationId: number,
    userId: number
  ) {
    await this.getDestination(tripId, destinationId, userId);

    const deleted = await this.repository.delete(
      destinationId,
      tripId
    );

    if (!deleted) {
      throw new AppError("Destination not found", 404);
    }
  }
}

export default new DestinationService(
  destinationRepository,
  tripService
);