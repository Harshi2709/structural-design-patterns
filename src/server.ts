/**
 * Express Server
 * Serves the frontend and provides API endpoints
 */

import express from 'express';
import path from 'path';
import { ExternalWeatherAPI } from './external/ExternalWeatherAPI';
import { WeatherAPIAdapter } from './adapter/WeatherAPIAdapter';
import { WeatherAPIHandler } from './decorator/WeatherAPIHandler';
import { AuthenticationDecorator } from './decorator/AuthenticationDecorator';
import { Request as APIRequest } from './decorator/APIHandler';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Initialize the design pattern components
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

// API endpoint
app.get('/api/weather/:city', async (req, res) => {
  const city = req.params.city;
  const authHeader = req.headers.authorization as string | undefined;

  // Create API request object
  const apiRequest: APIRequest = {
    path: `/weather/${city}`,
    method: 'GET',
    headers: {
      ...(authHeader && { authorization: authHeader })
    }
  };

  try {
    // Process through decorator and handler
    const response = await authenticatedHandler.handle(apiRequest);
    
    // Send response
    res.status(response.statusCode).json(response.body);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    patterns: ['Adapter', 'Decorator'],
    timestamp: new Date().toISOString()
  });
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🚀 Structural Design Patterns Server');
  console.log('='.repeat(60));
  console.log(`📡 Server running at: http://localhost:${PORT}`);
  console.log(`🌐 Open your browser and visit the URL above`);
  console.log('='.repeat(60));
  console.log('\n✓ Adapter Pattern: Active');
  console.log('✓ Decorator Pattern: Active');
  console.log(`✓ Valid Tokens: ${validTokens.length} registered\n`);
});
