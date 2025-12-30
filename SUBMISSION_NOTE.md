# BrandPeek - Submission Note

## Backend Used
Mock API service (`services/api.js`) that simulates real API calls with network delays and error handling. This approach ensures reliability and consistent testing. The service structure allows easy replacement with a real REST API endpoint by updating the `API_BASE_URL` and fetch functions.

## Project Structure
```
brandpeek/
├── App.js                    # Main app with React Navigation
├── screens/
│   ├── HomeScreen.js         # Home screen with brand list and radial gradient
│   └── BrandDetailScreen.js  # Brand detail view with Follow button
├── services/
│   └── api.js                # API service (mock backend)
├── components/
│   └── RadialGradient.js     # SVG-based radial gradient component
└── README.md                 # Complete documentation
```

## Live Project Access
- **Expo Go**: Scan QR code from `npx expo start --tunnel`
- **QR Code**: Available in terminal when Expo server is running
- **Expo Link**: `exp://` URL shown in terminal

## Setup Instructions
1. `npm install` - Install dependencies
2. `npx expo start --tunnel` - Start development server
3. Scan QR code with Expo Go app
4. App will load and fetch brands automatically

