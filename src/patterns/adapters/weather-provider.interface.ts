export interface WeatherResult {
  location: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  current: {
    time: string;
    temperature: number;
    feelsLike: number;
    humidity: number;
    precipitation: number;
    windSpeed: number;
    weatherCode: number;
  };
  daily: {
    date: string;
    minTemperature: number;
    maxTemperature: number;
    precipitation: number;
    weatherCode: number;
  }[];
}

export interface WeatherProvider {
  getWeather(location: string): Promise<WeatherResult>;
}