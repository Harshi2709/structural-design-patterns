/**
 * Target Interface
 * This is the interface our application expects
 */

export interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  lastUpdated: Date;
}

export interface WeatherService {
  getWeather(city: string): Promise<WeatherData>;
}
