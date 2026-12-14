import tripRepository from "./trip.repository";
import AppError from "../../utils/app-error";
import tripEventPublisher from "../../patterns/observers/trip-event.publisher.js";

class TripService {
  async createTrip(
    data: {
      title: string;
      startDate: string;
      endDate: string;
      budget: number;
    },
    userId: number
  ) {
    if (data.endDate < data.startDate) {
      throw new AppError("End date cannot precede start date", 400);
    }

    const trip = await tripRepository.create({ ...data, userId });

    await tripEventPublisher.notify({
      tripId: trip.id,
      userId: trip.userId,
      title: trip.title,
    });

    return trip;
  }

  async getTrips(userId: number) {
    return tripRepository.findAllByUser(userId);
  }

  async getTrip(id: number, userId: number) {
    const trip = await tripRepository.findById(id, userId);

    if (!trip) {
      throw new AppError("Trip not found", 404);
    }

    return trip;
  }

  async updateTrip(
    id: number,
    userId: number,
    data: {
      title?: string;
      startDate?: string;
      endDate?: string;
      budget?: number;
    }
  ) {
    const trip = await this.getTrip(id, userId);

    const startDate = data.startDate ?? trip.startDate;
    const endDate = data.endDate ?? trip.endDate;

    if (endDate < startDate) {
      throw new AppError("End date cannot precede start date", 400);
    }

    return tripRepository.update(trip, data);
  }

  async deleteTrip(id: number, userId: number) {
    const trip = await this.getTrip(id, userId);
    await tripRepository.delete(trip);
  }
}

export default new TripService();