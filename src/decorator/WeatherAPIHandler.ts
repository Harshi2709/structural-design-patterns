/**
 * Concrete Component
 * Basic API handler without authentication
 */

import { APIHandler, Request, Response } from './APIHandler';
import { WeatherService } from '../adapter/WeatherService';

export class WeatherAPIHandler implements APIHandler {
  private weatherService: WeatherService;

  constructor(weatherService: WeatherService) {
    this.weatherService = weatherService;
  }

  async handle(request: Request): Promise<Response> {
    try {
      // Extract city from request path (e.g., /weather/london)
      const city = this.extractCityFromPath(request.path);
      
      if (!city) {
        return {
          statusCode: 400,
          body: { error: 'City parameter is required' }
        };
      }

      // Fetch weather data
      const weatherData = await this.weatherService.getWeather(city);

      return {
        statusCode: 200,
        body: {
          success: true,
          data: weatherData
        }
      };
    } catch (error) {
      return {
        statusCode: 500,
        body: {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      };
    }
  }

  private extractCityFromPath(path: string): string | null {
    const match = path.match(/\/weather\/([^\/]+)/);
    return match ? match[1] : null;
  }
}
