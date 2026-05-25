/**
 * Interactive CLI Application
 * Demonstrates both Adapter and Decorator patterns with user input
 */

import * as readline from 'readline';
import { ExternalWeatherAPI } from './external/ExternalWeatherAPI';
import { WeatherAPIAdapter } from './adapter/WeatherAPIAdapter';
import { WeatherAPIHandler } from './decorator/WeatherAPIHandler';
import { AuthenticationDecorator } from './decorator/AuthenticationDecorator';
import { Request } from './decorator/APIHandler';

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Promisify readline question
function question(query: string): Promise<string> {
  return new Promise(resolve => rl.question(query, resolve));
}

async function main() {
  console.log('='.repeat(60));
  console.log('🏗️  STRUCTURAL DESIGN PATTERNS - INTERACTIVE DEMO');
  console.log('='.repeat(60));
  console.log();

  // Initialize components
  const externalAPI = new ExternalWeatherAPI();
  const weatherService = new WeatherAPIAdapter(externalAPI);
  const basicHandler = new WeatherAPIHandler(weatherService);

  const validTokens = [
    'secret-token-123',
    'admin-token-456',
    'user-token-789'
  ];

  const authenticatedHandler = new AuthenticationDecorator(
    basicHandler,
    validTokens
  );

  console.log('✓ Adapter Pattern: Active (wraps external API)');
  console.log('✓ Decorator Pattern: Active (validates authentication)');
  console.log();
  console.log('📋 Available Cities: london, newyork, tokyo');
  console.log('🔑 Valid Tokens: secret-token-123, admin-token-456, user-token-789');
  console.log();

  // Main loop
  let continueLoop = true;
  
  while (continueLoop) {
    console.log('='.repeat(60));
    console.log('🌤️  WEATHER REQUEST');
    console.log('='.repeat(60));
    
    // Get city input
    const city = await question('\nEnter city (london/newyork/tokyo): ');
    
    if (!city.trim()) {
      console.log('❌ City cannot be empty!\n');
      continue;
    }

    // Get token input
    const token = await question('Enter authentication token (or press Enter for none): ');
    
    // Build request
    const request: Request = {
      path: `/weather/${city.toLowerCase().trim()}`,
      method: 'GET',
      headers: token.trim() ? {
        'authorization': `Bearer ${token.trim()}`
      } : {}
    };

    console.log('\n📤 Sending Request...');
    console.log('-'.repeat(60));
    console.log('Path:', request.path);
    console.log('Method:', request.method);
    console.log('Headers:', JSON.stringify(request.headers, null, 2));
    console.log();

    // Process request through decorator and handler
    try {
      const response = await authenticatedHandler.handle(request);
      
      console.log('📥 Response Received');
      console.log('-'.repeat(60));
      console.log(`Status: ${response.statusCode}`);
      console.log();

      if (response.statusCode === 200) {
        // Success - display weather data
        const data = response.body.data;
        console.log('✅ SUCCESS!');
        console.log();
        console.log('🌍 City:', data.city);
        console.log('🌡️  Temperature:', `${data.temperature}°C`);
        console.log('☁️  Condition:', data.condition);
        console.log('💧 Humidity:', `${data.humidity}%`);
        console.log('🕐 Last Updated:', new Date(data.lastUpdated).toLocaleString());
        console.log();
        console.log('📦 Adapter Pattern: Transformed external API format to internal format');
        console.log('🎨 Decorator Pattern: Authentication validated successfully');
      } else {
        // Error - display error message
        console.log('❌ REQUEST FAILED');
        console.log();
        console.log('Error:', response.body.error);
        console.log();
        
        if (response.statusCode === 401) {
          console.log('🎨 Decorator Pattern: Authentication check failed');
          console.log('💡 Tip: Use one of the valid tokens listed above');
        }
      }
    } catch (error) {
      console.log('❌ ERROR:', error instanceof Error ? error.message : 'Unknown error');
    }

    console.log();
    
    // Ask if user wants to continue
    const again = await question('Make another request? (y/n): ');
    continueLoop = again.toLowerCase().trim() === 'y';
    console.log();
  }

  console.log('='.repeat(60));
  console.log('👋 Thank you for using the Design Patterns Demo!');
  console.log('='.repeat(60));
  
  rl.close();
}

// Run the interactive demo
main().catch(console.error);
