/**
 * Mock External REST API
 * This simulates a third-party weather API with its own data format
 */

export interface ExternalWeatherResponse {
  location_name: string;
  temp_celsius: number;
  weather_condition: string;
  humidity_percent: number;
  timestamp: string;
}

export class ExternalWeatherAPI {
  /**
   * Simulates fetching weather data from an external API
   * Returns data in the external API's format
   */
  async fetchWeatherData(city: string): Promise<ExternalWeatherResponse> {
    // Simulate API delay
    await this.delay(100);

    // Mock data with external API format
    const mockData: Record<string, ExternalWeatherResponse> = {
      'london': {
        location_name: 'London, UK',
        temp_celsius: 15,
        weather_condition: 'Cloudy',
        humidity_percent: 75,
        timestamp: new Date().toISOString()
      },
      'newyork': {
        location_name: 'New York, USA',
        temp_celsius: 22,
        weather_condition: 'Sunny',
        humidity_percent: 60,
        timestamp: new Date().toISOString()
      },
      'tokyo': {
        location_name: 'Tokyo, Japan',
        temp_celsius: 18,
        weather_condition: 'Rainy',
        humidity_percent: 85,
        timestamp: new Date().toISOString()
      }
    };

    const normalizedCity = city.toLowerCase().replace(/\s+/g, '');
    
    if (!mockData[normalizedCity]) {
      throw new Error(`Weather data not available for ${city}`);
    }

    return mockData[normalizedCity];
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
