import destinationRepository from "./destination.repository";
import tripService from "../trips/trip.container";
import AppError from "../../utils/app-error";

class DestinationService {
  async createDestination(
    tripId: number,
    userId: number,
    data: {
      name: string;
      location: string;
      description?: string;
    }
  ) {
    await tripService.getTrip(tripId, userId);

    return destinationRepository.create({
      ...data,
      tripId,
    });
  }

  async getDestinations(tripId: number, userId: number) {
    await tripService.getTrip(tripId, userId);

    return destinationRepository.findAllByTrip(tripId);
  }

  async getDestination(
    tripId: number,
    destinationId: number,
    userId: number
  ) {
    await tripService.getTrip(tripId, userId);

    const destination = await destinationRepository.findById(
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
    data: {
      name?: string;
      location?: string;
      description?: string;
    }
  ) {
    const destination = await this.getDestination(
      tripId,
      destinationId,
      userId
    );

    return destinationRepository.update(destination, data);
  }

  async deleteDestination(
    tripId: number,
    destinationId: number,
    userId: number
  ) {
    const destination = await this.getDestination(
      tripId,
      destinationId,
      userId
    );

    await destinationRepository.delete(destination);
  }
}

export default new DestinationService();