# BrandPeek

A polished React Native app built with Expo that displays top brands with beautiful gradient UI and API integration.

## Features

- 🏠 **Home Screen** - Radial gradient background with "Top Brands Today" header
- 📱 **Brand List** - Fetch and display 5-10 brands from API
- 📖 **Brand Detail Screen** - Full brand details with Follow button
- 🎨 **Beautiful Gradients** - Radial and linear gradients throughout
- ⚡ **API Integration** - Fetch brands and brand details
- 🔄 **Loading States** - Activity indicators while fetching data
- ⚠️ **Error Handling** - Error screens and retry functionality
- 🔄 **Pull to Refresh** - Refresh brand list on home screen

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo Go app on your phone (iOS/Android)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Run on your device:
   - Scan the QR code with Expo Go app (iOS/Android)
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser

## Project Structure

```
brandpeek/
├── App.js                    # Main app component with navigation
├── screens/
│   ├── HomeScreen.js          # Home screen with brand list
│   └── BrandDetailScreen.js   # Brand detail view
├── services/
│   └── api.js                 # API service for fetching brands
├── components/
│   └── RadialGradient.js      # SVG-based radial gradient component
├── package.json
└── app.json
```

## API Choice & Implementation

### Why This API Approach?

I chose to implement a **mock API service** (`services/api.js`) that simulates real API calls for the following reasons:

1. **Reliability**: Free public APIs for brand data are limited and often have rate limits or unreliable uptime
2. **Consistency**: Ensures the app works consistently without depending on external services
3. **Realistic Simulation**: Includes network delays and error simulation (10% failure rate) to test error handling
4. **Production Ready**: The service structure allows easy replacement with a real API endpoint

### API Structure

- **`fetchBrands()`**: Fetches list of 8 brands
  - Returns: `{ success: boolean, data: Brand[] | error: string }`
  - Simulates 1 second network delay
  - 10% chance of simulated failure for testing

- **`fetchBrandDetails(id)`**: Fetches detailed information for a specific brand
  - Returns: `{ success: boolean, data: Brand | error: string }`
  - Simulates 1 second network delay
  - 10% chance of simulated failure for testing

### Replacing with Real API

To use a real API, simply update the `API_BASE_URL` in `services/api.js` and modify the fetch functions to make actual HTTP requests:

```javascript
const response = await fetch(`${API_BASE_URL}/brands`);
const data = await response.json();
```

## Why This Project Structure?

1. **Separation of Concerns**: 
   - `screens/` - UI components
   - `services/` - Business logic and API calls
   - Clear separation makes code maintainable

2. **Scalability**: 
   - Easy to add new screens
   - API service can be extended with more endpoints
   - Components are reusable

3. **Testability**: 
   - Services can be easily mocked
   - Screens are isolated and testable

4. **Best Practices**: 
   - Follows React Native and Expo conventions
   - Clean code structure
   - Easy for other developers to understand

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform and tooling
- **React Navigation** - Screen navigation
- **Expo Linear Gradient** - Beautiful gradient backgrounds
- **React Hooks** - State management (useState, useEffect)

## Features in Detail

### Home Screen
- Radial gradient background (purple to violet)
- "Top Brands Today" header
- FlatList of brands with logo, name, and description
- Pull-to-refresh functionality
- Loading spinner while fetching
- Error screen with retry button

### Brand Detail Screen
- Subtle gradient background (pink to red)
- Brand logo, name, and tagline
- Follow/Following button (UI only, no backend)
- Statistics (followers, posts)
- About section
- Detail cards (category, founded, location, website)
- Loading and error states

### Error Handling
- Network error simulation (10% chance)
- Error screens with retry functionality
- User-friendly error messages
- Graceful degradation

## Backend Used

**Mock API Service** (simulated backend)
- Location: `services/api.js`
- Simulates real API calls with delays
- Includes error simulation for testing
- Easy to replace with real API endpoint

## Setup Instructions

1. Clone or download this repository
2. Navigate to the project directory
3. Run `npm install` to install dependencies
4. Run `npm start` to start the Expo development server
5. Scan the QR code with Expo Go app on your phone
6. The app will load and fetch brands automatically

## Notes

- The Follow button is UI-only (no backend implementation as per requirements)
- API calls simulate network delays (1 second)
- Error handling includes retry functionality
- All gradients use Expo Linear Gradient for smooth rendering
- The app is optimized for mobile devices

## License

This project is created for educational/assignment purposes.
