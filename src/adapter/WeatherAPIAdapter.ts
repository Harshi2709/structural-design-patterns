/**
 * Adapter Pattern Implementation
 * Adapts the external API to our application's interface
 */

import { ExternalWeatherAPI, ExternalWeatherResponse } from '../external/ExternalWeatherAPI';
import { WeatherService, WeatherData } from './WeatherService';

export class WeatherAPIAdapter implements WeatherService {
  private externalAPI: ExternalWeatherAPI;

  constructor(externalAPI: ExternalWeatherAPI) {
    this.externalAPI = externalAPI;
  }

  /**
   * Adapts the external API call to our application's interface
   * Transforms the external data format to our internal format
   */
  async getWeather(city: string): Promise<WeatherData> {
    try {
      // Call the external API
      const externalData = await this.externalAPI.fetchWeatherData(city);
      
      // Transform external format to our internal format
      return this.adaptResponse(externalData);
    } catch (error) {
      throw new Error(`Failed to fetch weather: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Transforms external API response to our internal format
   */
  private adaptResponse(externalData: ExternalWeatherResponse): WeatherData {
    return {
      city: externalData.location_name,
      temperature: externalData.temp_celsius,
      condition: externalData.weather_condition,
      humidity: externalData.humidity_percent,
      lastUpdated: new Date(externalData.timestamp)
    };
  }
}
