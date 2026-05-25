# Structural Design Patterns Demo 🏗️

This project demonstrates two key structural design patterns with an interactive web interface:

1. **Adapter Pattern** 📦 - Wraps a mock external REST API to provide a consistent interface
2. **Decorator Pattern** 🎨 - Adds authentication checks to API handlers

## Project Structure

```
├── src/
│   ├── adapter/          # Adapter pattern implementation
│   ├── decorator/        # Decorator pattern implementation
│   ├── external/         # Mock external API
│   ├── main.ts          # CLI demo application
│   └── server.ts        # Web server
├── public/
│   ├── index.html       # Frontend UI
│   ├── styles.css       # Styling
│   └── app.js           # Frontend logic
├── package.json
└── tsconfig.json
```

## Running the Project

### Web Interface (Recommended)
```bash
npm install
npm start
```
Then open your browser to `http://localhost:3000`

### CLI Demo
```bash
npm run demo
```

## Features

### Interactive Web UI
- 🌤️ Select cities (London, New York, Tokyo)
- 🔐 Test different authentication scenarios
- 📊 Real-time request/response visualization
- 🎨 Beautiful, responsive design
- 🔄 Visual pattern flow diagram

### Authentication Scenarios
- ✅ Valid tokens: `secret-token-123`, `admin-token-456`, `user-token-789`
- ❌ Invalid token testing
- ⚠️ No token (unauthorized) testing

## Patterns Explained

### Adapter Pattern
The adapter wraps an external weather API that returns data in a different format (`temp_celsius`, `location_name`), adapting it to our application's expected interface (`temperature`, `city`).

### Decorator Pattern
The decorator adds authentication checks to API handlers without modifying the original handler code. It validates Bearer tokens and returns 401 for unauthorized requests.
