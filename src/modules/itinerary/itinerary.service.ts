import itineraryRepository from "./itinerary.repository";

import {
  ItineraryRepository,
  CreateItineraryData,
  UpdateItineraryData,
} from "./itinerary.repository.interface";

import tripService from "../trips/trip.container";
import AppError from "../../utils/app-error";

export class ItineraryService {
  constructor(
    private readonly repository: ItineraryRepository
  ) {}

  private validateActivityDate(
    date: string,
    startDate: string,
    endDate: string
  ): void {
    if (date < startDate || date > endDate) {
      throw new AppError(
        "Activity date must be within the trip dates",
        400
      );
    }
  }

  async createItinerary(
    tripId: number,
    userId: number,
    data: Omit<CreateItineraryData, "tripId" | "estimatedCost"> & {
      estimatedCost?: number;
    }
  ) {
    const trip = await tripService.getTrip(tripId, userId);

    this.validateActivityDate(
      data.date,
      trip.startDate,
      trip.endDate
    );

    return this.repository.create({
      ...data,
      estimatedCost: data.estimatedCost ?? 0,
      tripId,
    });
  }

  async getItineraries(tripId: number, userId: number) {
    await tripService.getTrip(tripId, userId);

    return this.repository.findAllByTrip(tripId);
  }

  async getItinerary(
    tripId: number,
    itineraryId: number,
    userId: number
  ) {
    await tripService.getTrip(tripId, userId);

    const itinerary = await this.repository.findById(
      itineraryId,
      tripId
    );

    if (!itinerary) {
      throw new AppError("Itinerary activity not found", 404);
    }

    return itinerary;
  }

  async updateItinerary(
    tripId: number,
    itineraryId: number,
    userId: number,
    data: UpdateItineraryData
  ) {
    const [trip] = await Promise.all([
      tripService.getTrip(tripId, userId),
      this.getItinerary(tripId, itineraryId, userId),
    ]);

    if (data.date) {
      this.validateActivityDate(
        data.date,
        trip.startDate,
        trip.endDate
      );
    }

    const updatedItinerary = await this.repository.update(
      itineraryId,
      tripId,
      data
    );

    if (!updatedItinerary) {
      throw new AppError("Itinerary activity not found", 404);
    }

    return updatedItinerary;
  }

  async deleteItinerary(
    tripId: number,
    itineraryId: number,
    userId: number
  ) {
    await this.getItinerary(tripId, itineraryId, userId);

    const deleted = await this.repository.delete(
      itineraryId,
      tripId
    );

    if (!deleted) {
      throw new AppError("Itinerary activity not found", 404);
    }
  }
}

export default new ItineraryService(itineraryRepository);
