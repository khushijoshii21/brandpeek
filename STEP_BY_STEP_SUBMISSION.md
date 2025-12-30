# Step-by-Step Submission Procedure for BrandPeek

## Step 1: Prepare GitHub Repository

### 1.1 Create GitHub Account (if you don't have one)
- Go to [github.com](https://github.com)
- Sign up for a free account

### 1.2 Create New Repository
1. Click the "+" icon in top right → "New repository"
2. Repository name: `brandpeek` (or any name you prefer)
3. Description: "BrandPeek - React Native Brand Discovery App"
4. Set to **Public** (so evaluators can access it)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### 1.3 Initialize Git and Push Code
Open your terminal in the project folder and run:

```bash
# Navigate to your project folder
cd C:\Users\Khushi\OneDrive\Desktop\assignment

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - BrandPeek app with API integration"

# Add your GitHub repository as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/brandpeek.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note**: You'll be asked for your GitHub username and password (or personal access token)

### 1.4 Verify Repository
- Go to your GitHub repository page
- Verify all files are uploaded
- Check that README.md is visible

---

## Step 2: Get Expo Go Link/QR Code

### 2.1 Start Expo Server
Open terminal in your project folder:

```bash
cd C:\Users\Khushi\OneDrive\Desktop\assignment
npx expo start --tunnel
```

### 2.2 Wait for QR Code
- Wait 30-60 seconds for the server to start
- You'll see a QR code in your terminal
- You'll also see a URL like: `exp://dsxxt7y.anonymous.8085.exp.direct`

### 2.3 Capture QR Code
**Option A: Screenshot**
- Take a screenshot of the QR code from terminal
- Save it as `expo-qr-code.png`

**Option B: Copy URL**
- Copy the `exp://` URL from terminal
- This is your Expo Go link

### 2.4 Test the Link
- Open Expo Go app on your phone
- Scan the QR code OR enter the URL manually
- Verify the app loads correctly

---

## Step 3: Prepare Brief Note

### 3.1 Copy the Note
Open `SUBMISSION_NOTE.txt` and copy this text:

```
BACKEND USED:
Mock API service (services/api.js) that simulates real API calls with network delays and error handling. This ensures reliability and consistent testing while allowing easy replacement with a real REST API endpoint.

PROJECT STRUCTURE:
Organized into screens/ (UI components), services/ (API logic), and components/ (reusable UI). Follows React Native best practices with clear separation of concerns for maintainability and scalability.
```

### 3.2 Save It
- Save this in a text file or document
- You'll paste it in your submission form

---

## Step 4: Record Screen Recording (2 minutes)

### 4.1 Prepare Your Screen
- Close unnecessary applications
- Open your project folder in File Explorer
- Have your terminal ready with Expo server running
- Have Expo Go app ready on your phone (or simulator)

### 4.2 Start Screen Recording

**Windows:**
- Press `Windows Key + G` to open Game Bar
- Click the record button (or press `Windows Key + Alt + R`)

**Mac:**
- Press `Shift + Command + 5`
- Select "Record Entire Screen" or "Record Selected Portion"

**Alternative Tools:**
- OBS Studio (free, professional)
- QuickTime (Mac)
- Zoom (record screen share)

### 4.3 Record This Sequence (2 minutes total):

**Part 1: Folder Structure (30 seconds)**
1. Show your project folder in File Explorer
2. Navigate through folders:
   - `screens/` - "This contains our UI screens"
   - `services/` - "This has our API service"
   - `components/` - "Reusable components like RadialGradient"
3. Show key files: `App.js`, `package.json`, `README.md`

**Part 2: Running the App (60 seconds)**
1. Show terminal with `npx expo start --tunnel` running
2. Point to QR code: "This is the QR code for Expo Go"
3. Show phone/simulator with Expo Go app
4. Show app loading: "The app is loading with a loading spinner"
5. Show brands list appearing: "Here are the brands fetched from our API"
6. Tap on a brand: "Let me tap on Nike to see the detail screen"
7. Show detail screen: "Here's the brand detail with Follow button"
8. Tap Follow button: "The Follow button toggles (UI only)"
9. Go back: "Let me go back to the home screen"

**Part 3: Code Highlights (30 seconds)**
1. Open `services/api.js` in code editor
2. Explain: "This is our mock API service that simulates real API calls"
3. Open `components/RadialGradient.js`
4. Explain: "This creates the radial gradient using SVG"
5. Open `screens/HomeScreen.js`
6. Point to API call: "Here's where we fetch brands from the API"

### 4.4 Stop Recording
- Stop the recording
- Save the file as `brandpeek-demo.mp4` or similar

### 4.5 Verify Recording
- Watch the recording
- Ensure it's under 2 minutes
- Check audio is clear (if you're speaking)
- Verify all important features are shown

---

## Step 5: Compile Submission

### 5.1 Gather All Materials
Create a folder with:
- ✅ GitHub repository link
- ✅ Expo Go QR code image OR `exp://` URL
- ✅ Brief note (from Step 3)
- ✅ Screen recording video file

### 5.2 Create Submission Document
Create a document (Word/Google Docs) with:

```
BRANDPEEK - SUBMISSION

1. GitHub Repository:
   [Your GitHub repo URL]

2. Live Project Access:
   Expo Go QR Code: [Attach QR code image]
   OR
   Expo Go Link: [exp:// URL]

3. Brief Note:
   BACKEND USED:
   Mock API service (services/api.js) that simulates real API calls with network delays and error handling. This ensures reliability and consistent testing while allowing easy replacement with a real REST API endpoint.

   PROJECT STRUCTURE:
   Organized into screens/ (UI components), services/ (API logic), and components/ (reusable UI). Follows React Native best practices with clear separation of concerns for maintainability and scalability.

4. Screen Recording:
   [Attach video file or provide link]
```

---

## Step 6: Submit

### 6.1 Check Submission Platform
- Check where you need to submit (email, portal, etc.)
- Note file size limits for video

### 6.2 Upload/Submit
- Upload screen recording (or provide link if using YouTube/Drive)
- Provide GitHub repository link
- Attach QR code image or provide Expo Go link
- Paste brief note
- Submit!

---

## Quick Checklist

Before submitting, verify:

- [ ] GitHub repository is public and accessible
- [ ] All code files are pushed to GitHub
- [ ] README.md is complete and visible
- [ ] Expo Go link/QR code works (test it!)
- [ ] Screen recording is under 2 minutes
- [ ] Screen recording shows all required features
- [ ] Brief note is ready to copy-paste
- [ ] All files are properly named and organized

---

## Troubleshooting

### Git Push Issues
- If authentication fails, use GitHub Personal Access Token
- Go to GitHub Settings → Developer settings → Personal access tokens
- Create token with `repo` permissions
- Use token as password when pushing

### Expo Server Issues
- If tunnel doesn't work, try: `npx expo start --lan`
- Make sure phone and computer are on same Wi-Fi
- Check firewall settings

### Screen Recording Issues
- If file is too large, compress it or upload to YouTube/Drive
- If recording is too long, edit it or re-record focusing on key features

---

## Final Tips

1. **Test Everything**: Make sure app works before recording
2. **Practice**: Do a dry run of your screen recording
3. **Be Clear**: Speak clearly if you're narrating
4. **Stay Calm**: Take your time, you have everything ready
5. **Double Check**: Verify all links work before submitting

Good luck! 🚀

