# BrandPeek - Submission Guide

## ✅ Submission Checklist

### 1. GitHub Repository
- [x] **Repository Link**: Create a GitHub repo and push all code
- [x] **README.md**: Complete with setup instructions (already included)
- [x] **All Files**: Ensure all source files are committed

**Steps to create GitHub repo:**
```bash
git init
git add .
git commit -m "Initial commit - BrandPeek app"
# Create repo on GitHub, then:
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Live Project Access

#### Option A: Expo Go QR Code (Recommended)
1. Start the Expo server:
   ```bash
   npx expo start --tunnel
   ```
2. A QR code will appear in your terminal
3. Share the QR code screenshot or the `exp://` URL

#### Option B: Expo Go Link
- The terminal will show a URL like: `exp://dsxxt7y.anonymous.8085.exp.direct`
- Share this link directly

#### Option C: Expo Snack (Alternative)
- Upload to [snack.expo.dev](https://snack.expo.dev)
- Share the snack link

### 3. Brief Note (2-4 lines)

**Copy this for your submission:**

```
Backend: Mock API service (services/api.js) that simulates real API calls with network delays and error handling. This ensures reliability and consistent testing while allowing easy replacement with a real REST API endpoint.

Project Structure: Organized into screens/ (UI components), services/ (API logic), and components/ (reusable UI). Follows React Native best practices with clear separation of concerns for maintainability and scalability.
```

### 4. Screen Recording (2 minutes)

**What to include in your screen recording:**

1. **Folder Structure Walkthrough (30 seconds)**
   - Show the project directory
   - Explain: `screens/`, `services/`, `components/`
   - Mention key files: `App.js`, `HomeScreen.js`, `api.js`

2. **Running the App (60 seconds)**
   - Show terminal with `npx expo start --tunnel`
   - Show QR code
   - Scan with Expo Go (or show simulator)
   - Show app loading with loading spinner
   - Show brands list appearing
   - Tap on a brand to show detail screen
   - Show Follow button working
   - Show error handling (if possible, or mention it)

3. **Code Highlights (30 seconds)**
   - Show API service file (`services/api.js`)
   - Show RadialGradient component
   - Show HomeScreen with API integration
   - Mention key features: error handling, loading states

**Recording Tips:**
- Use screen recording software (OBS, QuickTime, Windows Game Bar)
- Speak clearly and explain what you're showing
- Keep it under 2 minutes
- Show the most important features

## Quick Submission Summary

1. **GitHub Repo**: Push code to GitHub
2. **Expo Link**: Share QR code or `exp://` URL from terminal
3. **Brief Note**: Use the 2-4 line note above
4. **Screen Recording**: 2-minute walkthrough as described

## Files to Include in GitHub

Make sure these are committed:
- ✅ All source files (`App.js`, screens, services, components)
- ✅ `package.json` and `package-lock.json`
- ✅ `app.json`
- ✅ `README.md`
- ✅ `babel.config.js`
- ✅ `.gitignore`
- ❌ Don't commit `node_modules/` (should be in `.gitignore`)

## Testing Before Submission

1. ✅ App loads without errors
2. ✅ Brands fetch and display correctly
3. ✅ Navigation to detail screen works
4. ✅ Follow button toggles
5. ✅ Error handling works (retry button)
6. ✅ Loading states show properly
7. ✅ Radial gradient displays correctly

Good luck with your submission! 🚀

