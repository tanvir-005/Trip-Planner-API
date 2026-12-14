import itineraryRepository from "./itinerary.repository";
import tripService from "../trips/trip.container";
import AppError from "../../utils/app-error";

class ItineraryService {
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
    data: {
      title: string;
      description?: string;
      date: string;
      estimatedCost?: number;
    }
  ) {
    const trip = await tripService.getTrip(tripId, userId);

    this.validateActivityDate(
      data.date,
      trip.startDate,
      trip.endDate
    );

    return itineraryRepository.create({
      ...data,
      estimatedCost: data.estimatedCost ?? 0,
      tripId,
    });
  }

  async getItineraries(tripId: number, userId: number) {
    await tripService.getTrip(tripId, userId);

    return itineraryRepository.findAllByTrip(tripId);
  }

  async getItinerary(
    tripId: number,
    itineraryId: number,
    userId: number
  ) {
    await tripService.getTrip(tripId, userId);

    const itinerary = await itineraryRepository.findById(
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
    data: {
      title?: string;
      description?: string;
      date?: string;
      estimatedCost?: number;
    }
  ) {
    const [trip, itinerary] = await Promise.all([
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

    return itineraryRepository.update(itinerary, data);
  }

  async deleteItinerary(
    tripId: number,
    itineraryId: number,
    userId: number
  ) {
    const itinerary = await this.getItinerary(
      tripId,
      itineraryId,
      userId
    );

    await itineraryRepository.delete(itinerary);
  }
}

export default new ItineraryService();