import AppError from "../../utils/app-error";
import type {
  TripRepository,
  CreateTripData,
  UpdateTripData,
} from "./trip.repository.interface";
import type { TripEventPublisher } from "../../patterns/observers/trip-event.publisher.js";

export class TripService {
  constructor(
    private readonly tripRepository: TripRepository,
    private readonly tripEventPublisher: TripEventPublisher
  ) {}

  async createTrip(
    data: Omit<CreateTripData, "userId">,
    userId: number
  ) {
    if (data.endDate < data.startDate) {
      throw new AppError("End date cannot precede start date", 400);
    }

    const trip = await this.tripRepository.create({ ...data, userId });

    try {
      await this.tripEventPublisher.notify({
        tripId: trip.id,
        userId: trip.userId,
        title: trip.title,
      });
    } catch (error) {
      console.error("Failed to publish trip-created event:", error);
    }

    return trip;
  }

  async getTrips(userId: number) {
    return this.tripRepository.findAllByUser(userId);
  }

  async getTrip(id: number, userId: number) {
    const trip = await this.tripRepository.findById(id, userId);

    if (!trip) {
      throw new AppError("Trip not found", 404);
    }

    return trip;
  }

  async updateTrip(id: number, userId: number, data: UpdateTripData) {
    const trip = await this.getTrip(id, userId);

    const startDate = data.startDate ?? trip.startDate;
    const endDate = data.endDate ?? trip.endDate;

    if (endDate < startDate) {
      throw new AppError("End date cannot precede start date", 400);
    }

    const updatedTrip = await this.tripRepository.update(id, userId, data);

    if (!updatedTrip) {
      throw new AppError("Trip not found", 404);
    }

    return updatedTrip;
  }

  async deleteTrip(id: number, userId: number) {
    const deleted = await this.tripRepository.delete(id, userId);

    if (!deleted) {
      throw new AppError("Trip not found", 404);
    }
  }
}
