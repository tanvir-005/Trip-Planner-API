import AppError from "../../utils/app-error.js";

import tripService from "../trips/trip.container.js";
import destinationRepository from "../destinations/destination.repository.js";

import type { TripService } from "../trips/trip.service.js";
import type { DestinationRepository } from "../destinations/destination.repository.interface.js";
import type { WeatherProvider } from "../../patterns/adapters/weather-provider.interface.js";

import weatherProvider from "../../patterns/adapters/open-meteo-weather.adapter.js";

export class WeatherService {
  constructor(
    private readonly trips: Pick<TripService, "getTrip">,
    private readonly destinations: DestinationRepository,
    private readonly weatherProvider: WeatherProvider
  ) {}

  async getWeather(
    tripId: number,
    userId: number,
    location?: string
  ) {
    await this.trips.getTrip(tripId, userId);

    let selectedLocation = location?.trim();

    if (!selectedLocation) {
      const savedDestinations =
        await this.destinations.findAllByTrip(tripId);

      const firstDestination = [...savedDestinations].sort(
        (a, b) => a.id - b.id
      )[0];

      if (!firstDestination) {
        throw new AppError(
          "No saved destination found for this trip. Provide a location.",
          400
        );
      }

      selectedLocation = firstDestination.location;
    }

    return this.weatherProvider.getWeather(selectedLocation);
  }
}

export default new WeatherService(
  tripService,
  destinationRepository,
  weatherProvider
);
