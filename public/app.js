// DOM Elements
const citySelect = document.getElementById('city-select');
const tokenSelect = document.getElementById('token-select');
const fetchWeatherBtn = document.getElementById('fetch-weather-btn');
const requestPreview = document.getElementById('request-preview');
const responsePreview = document.getElementById('response-preview');
const loading = document.getElementById('loading');
const responseContainer = document.getElementById('response-container');
const initialMessage = document.getElementById('initial-message');
const statusBadge = document.getElementById('status-badge');
const weatherDisplay = document.getElementById('weather-display');
const errorDisplay = document.getElementById('error-display');

// Weather Display Elements
const weatherIcon = document.getElementById('weather-icon');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const humidity = document.getElementById('humidity');
const timestamp = document.getElementById('timestamp');
const errorMessage = document.getElementById('error-message');

// Weather condition icons
const weatherIcons = {
    'Sunny': '☀️',
    'Cloudy': '☁️',
    'Rainy': '🌧️',
    'Snowy': '❄️',
    'Stormy': '⛈️',
    'Foggy': '🌫️',
    'Windy': '💨'
};

// Update request preview when selections change
function updateRequestPreview() {
    const city = citySelect.value;
    const token = tokenSelect.value;
    
    const request = {
        path: `/weather/${city}`,
        method: 'GET',
        headers: token ? {
            'authorization': `Bearer ${token}`
        } : {}
    };
    
    requestPreview.textContent = JSON.stringify(request, null, 2);
}

// Fetch weather data
async function fetchWeather() {
    const city = citySelect.value;
    const token = tokenSelect.value;
    
    // Show loading state
    initialMessage.classList.add('hidden');
    responseContainer.classList.add('hidden');
    loading.classList.remove('hidden');
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Make request to backend
        const response = await makeWeatherRequest(city, token);
        
        // Hide loading
        loading.classList.add('hidden');
        responseContainer.classList.remove('hidden');
        
        // Display response
        displayResponse(response);
        
    } catch (error) {
        loading.classList.add('hidden');
        responseContainer.classList.remove('hidden');
        displayError(error.message);
    }
}

// Simulate backend request
async function makeWeatherRequest(city, token) {
    // Simulate the adapter and decorator patterns
    
    // Step 1: Check authentication (Decorator Pattern)
    if (!token) {
        return {
            statusCode: 401,
            body: {
                success: false,
                error: 'Missing authorization header'
            },
            headers: {
                'WWW-Authenticate': 'Bearer'
            }
        };
    }
    
    const validTokens = ['secret-token-123', 'admin-token-456', 'user-token-789'];
    if (!validTokens.includes(token)) {
        return {
            statusCode: 401,
            body: {
                success: false,
                error: 'Invalid or expired token'
            },
            headers: {
                'WWW-Authenticate': 'Bearer'
            }
        };
    }
    
    // Step 2: Fetch from external API and adapt (Adapter Pattern)
    const externalData = getExternalWeatherData(city);
    
    if (!externalData) {
        return {
            statusCode: 404,
            body: {
                success: false,
                error: `Weather data not available for ${city}`
            }
        };
    }
    
    // Adapt external format to internal format
    const adaptedData = {
        city: externalData.location_name,
        temperature: externalData.temp_celsius,
        condition: externalData.weather_condition,
        humidity: externalData.humidity_percent,
        lastUpdated: new Date(externalData.timestamp)
    };
    
    return {
        statusCode: 200,
        body: {
            success: true,
            data: adaptedData
        }
    };
}

// Mock external API data
function getExternalWeatherData(city) {
    const mockData = {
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
    
    return mockData[city];
}

// Display successful response
function displayResponse(response) {
    responsePreview.textContent = JSON.stringify(response, null, 2);
    
    if (response.statusCode === 200) {
        // Success
        statusBadge.textContent = `✓ ${response.statusCode} OK`;
        statusBadge.className = 'status-badge status-success';
        
        weatherDisplay.classList.remove('hidden');
        errorDisplay.classList.add('hidden');
        
        const data = response.body.data;
        weatherIcon.textContent = weatherIcons[data.condition] || '🌤️';
        cityName.textContent = data.city;
        temperature.textContent = `${data.temperature}°C`;
        condition.textContent = data.condition;
        humidity.textContent = data.humidity;
        timestamp.textContent = new Date(data.lastUpdated).toLocaleString();
        
    } else {
        // Error
        statusBadge.textContent = `✗ ${response.statusCode} ${getStatusText(response.statusCode)}`;
        statusBadge.className = 'status-badge status-error';
        
        weatherDisplay.classList.add('hidden');
        errorDisplay.classList.remove('hidden');
        
        errorMessage.textContent = response.body.error;
    }
}

// Display error
function displayError(message) {
    responsePreview.textContent = JSON.stringify({ error: message }, null, 2);
    
    statusBadge.textContent = '✗ Error';
    statusBadge.className = 'status-badge status-error';
    
    weatherDisplay.classList.add('hidden');
    errorDisplay.classList.remove('hidden');
    
    errorMessage.textContent = message;
}

// Get HTTP status text
function getStatusText(code) {
    const statusTexts = {
        200: 'OK',
        401: 'Unauthorized',
        404: 'Not Found',
        500: 'Internal Server Error'
    };
    return statusTexts[code] || 'Error';
}

// Event Listeners
citySelect.addEventListener('change', updateRequestPreview);
tokenSelect.addEventListener('change', updateRequestPreview);
fetchWeatherBtn.addEventListener('click', fetchWeather);

// Initialize
updateRequestPreview();
