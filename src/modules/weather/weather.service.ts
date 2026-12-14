import AppError from "../../utils/app-error.js";
import tripService from "../trips/trip.container.js";
import weatherProvider from "../../patterns/adapters/open-meteo-weather.adapter.js";

class WeatherService {
  async getWeather(
    tripId: number,
    userId: number,
    location: string
  ) {
    await tripService.getTrip(tripId, userId);

    if (!location || !location.trim()) {
      throw new AppError("Location is required", 400);
    }

    return weatherProvider.getWeather(location.trim());
  }
}

export default new WeatherService();