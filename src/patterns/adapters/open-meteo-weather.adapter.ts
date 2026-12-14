import AppError from "../../utils/app-error.js";
import type {
  WeatherProvider,
  WeatherResult,
} from "./weather-provider.interface.js";

interface GeocodingResponse {
  results?: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  }[];
}

interface ForecastResponse {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    precipitation: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  daily: {
    time: string[];
    temperature_2m_min: number[];
    temperature_2m_max: number[];
    precipitation_sum: number[];
    weather_code: number[];
  };
}

class OpenMeteoWeatherAdapter implements WeatherProvider {
  async getWeather(location: string): Promise<WeatherResult> {
    try {
      // Step 1: Convert location name into coordinates.
      const geocodingUrl = new URL(
        "https://geocoding-api.open-meteo.com/v1/search"
      );

      geocodingUrl.search = new URLSearchParams({
        name: location,
        count: "1",
        language: "en",
        format: "json",
      }).toString();

      const geocodingResponse = await fetch(geocodingUrl);

      if (!geocodingResponse.ok) {
        throw new AppError("Weather provider unavailable", 502);
      }

      const geocodingData =
        (await geocodingResponse.json()) as GeocodingResponse;

      const place = geocodingData.results?.[0];

      if (!place) {
        throw new AppError("Location not found", 404);
      }

      // Step 2: Retrieve weather using coordinates.
      const forecastUrl = new URL(
        "https://api.open-meteo.com/v1/forecast"
      );

      forecastUrl.search = new URLSearchParams({
        latitude: String(place.latitude),
        longitude: String(place.longitude),
        current:
          "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,wind_speed_10m,weather_code",
        daily:
          "temperature_2m_min,temperature_2m_max,precipitation_sum,weather_code",
        timezone: "auto",
        forecast_days: "7",
      }).toString();

      const forecastResponse = await fetch(forecastUrl);

      if (!forecastResponse.ok) {
        throw new AppError("Weather provider unavailable", 502);
      }

      const forecast =
        (await forecastResponse.json()) as ForecastResponse;

      return {
        location: {
          name: place.name,
          country: place.country,
          latitude: place.latitude,
          longitude: place.longitude,
        },
        current: {
          time: forecast.current.time,
          temperature: forecast.current.temperature_2m,
          feelsLike: forecast.current.apparent_temperature,
          humidity: forecast.current.relative_humidity_2m,
          precipitation: forecast.current.precipitation,
          windSpeed: forecast.current.wind_speed_10m,
          weatherCode: forecast.current.weather_code,
        },
        daily: forecast.daily.time.map((date, index) => ({
          date,
          minTemperature: forecast.daily.temperature_2m_min[index],
          maxTemperature: forecast.daily.temperature_2m_max[index],
          precipitation: forecast.daily.precipitation_sum[index],
          weatherCode: forecast.daily.weather_code[index],
        })),
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      throw new AppError("Unable to retrieve weather data", 502);
    }
  }
}

export default new OpenMeteoWeatherAdapter();