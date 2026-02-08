# Setup Guide - Daily Must-Read News App

This guide will walk you through setting up your personalized news app from scratch. No development experience required!

## Prerequisites

Before you begin, you'll need to install:

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Choose the LTS (Long Term Support) version
   - Install and verify: Open Terminal and run `node --version`

2. **Expo Go App** on your iPhone
   - Download from the App Store
   - Free app for testing React Native apps

3. **Anthropic API Key**
   - Sign up at: https://console.anthropic.com/
   - Navigate to "API Keys" section
   - Create a new key (it will look like: `sk-ant-...`)
   - **Important**: Keep this key secret!

## Step 1: Backend Setup (5 minutes)

The backend is a Node.js server that fetches articles and uses Claude AI to curate them.

### 1.1 Install Backend Dependencies

Open Terminal and navigate to your project:

```bash
cd /Users/scottgartenberg/news-app/backend
npm install
```

This will install all required packages (might take 1-2 minutes).

### 1.2 Configure Environment Variables

Create your `.env` file:

```bash
cp .env.example .env
```

Open the `.env` file in a text editor and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
PORT=3000
NODE_ENV=development
CACHE_DURATION=12
```

**Replace `sk-ant-your-actual-api-key-here` with your real API key!**

### 1.3 Start the Backend Server

```bash
npm start
```

You should see:
```
🚀 News App Backend Server running on port 3000
📡 API endpoint: http://localhost:3000/api/articles
💚 Health check: http://localhost:3000/health
```

**Keep this terminal window open!** The server needs to stay running.

### 1.4 Test the Backend

Open a new terminal window and test the server:

```bash
curl http://localhost:3000/health
```

You should see a JSON response with status "ok".

## Step 2: Mobile App Setup (5 minutes)

### 2.1 Install App Dependencies

In a **new terminal window** (keep the backend running!):

```bash
cd /Users/scottgartenberg/news-app/app
npm install
```

### 2.2 Configure Backend URL

**Important**: You need to tell the mobile app where to find your backend.

#### Find Your Local IP Address:

**On Mac:**
1. Open System Settings
2. Go to Network
3. Select your WiFi connection
4. Your IP address will be shown (e.g., `192.168.1.100`)

**On Windows:**
1. Open Command Prompt
2. Type `ipconfig`
3. Look for "IPv4 Address" under your WiFi adapter

#### Update the App Configuration:

Open `app/src/services/api.js` in a text editor and update line 7:

```javascript
const API_BASE_URL = 'http://YOUR_IP_ADDRESS:3000';
```

For example, if your IP is `192.168.1.100`:
```javascript
const API_BASE_URL = 'http://192.168.1.100:3000';
```

**Note**: Your phone and computer must be on the same WiFi network!

### 2.3 Start the Mobile App

```bash
npx expo start
```

You'll see a QR code appear in the terminal.

### 2.4 Open on Your iPhone

1. Open the **Expo Go** app on your iPhone
2. Tap "Scan QR Code"
3. Point your camera at the QR code in the terminal
4. The app will load and display your curated articles!

## Step 3: Using the App

### First Launch

The first time you open the app, it will:
1. Show a loading screen ("Curating your articles...")
2. Fetch 20-30 articles for each category
3. Use Claude AI to select the best article for each
4. Display 4 cards with your curated articles

This might take 10-20 seconds on first load.

### Features

- **Tap any card** to open the full article in your browser
- **Pull down** to refresh and get new articles
- **Dark mode** automatically follows your iPhone's system setting
- **Offline mode**: Articles are cached for 12 hours

### Daily Usage

The app updates articles every 12 hours. Just open the app each morning to see your fresh curated articles!

## Troubleshooting

### Backend Issues

**Problem**: "ANTHROPIC_API_KEY not set" warning

**Solution**:
- Make sure you created the `.env` file
- Check that your API key is correct (no spaces, quotes, or extra characters)
- Restart the backend server

**Problem**: "Port 3000 already in use"

**Solution**:
- Change `PORT=3001` in your `.env` file
- Update `API_BASE_URL` in the mobile app to use `:3001`
- Restart the backend

**Problem**: "Error fetching RSS from..."

**Solution**:
- This is normal! Some RSS feeds are occasionally unavailable
- The backend will continue with other sources
- If all sources fail, check your internet connection

### Mobile App Issues

**Problem**: "Network request failed"

**Solutions**:
1. Make sure the backend is running (check the terminal)
2. Verify your `API_BASE_URL` has the correct IP address
3. Ensure your phone and computer are on the **same WiFi network**
4. Try pinging the backend: `curl http://YOUR_IP:3000/health`

**Problem**: "Failed to load articles"

**Solutions**:
1. Pull down to refresh the app
2. Check backend terminal for error messages
3. Verify your Anthropic API key is valid
4. Check you have API credits remaining at https://console.anthropic.com/

**Problem**: App shows blank/white screen

**Solutions**:
1. Shake your phone to open the Expo menu
2. Tap "Reload"
3. Check the terminal for error messages
4. Try restarting with `npx expo start --clear`

**Problem**: QR code not scanning

**Solutions**:
1. Make sure you're using the Expo Go app (not regular camera)
2. Try manually entering the URL shown in terminal
3. Use the "Enter URL manually" option in Expo Go

## Testing

### Test Backend Manually

You can test the backend endpoints using curl:

```bash
# Health check
curl http://localhost:3000/health

# Get all articles
curl http://localhost:3000/api/articles

# Get specific category
curl http://localhost:3000/api/articles/ai-tech

# Force refresh
curl -X POST http://localhost:3000/api/refresh
```

### Test on Simulator (Optional)

If you have Xcode installed, you can test on iOS simulator:

```bash
npx expo start
# Press 'i' to open iOS simulator
```

## Cost Monitoring

Keep track of your API usage:

1. Visit https://console.anthropic.com/
2. Go to "Usage" section
3. Monitor your token usage and costs

**Expected costs**: ~$0.15-0.50 per month with daily usage

## Next Steps

### Deployment Options

Once you're happy with the app, you can deploy it:

**Backend Deployment:**
- Railway (free tier): https://railway.app
- Render (free tier): https://render.com
- Vercel (serverless): https://vercel.com

**Mobile App Deployment:**
- TestFlight (free beta testing): `eas build --platform ios`
- App Store (requires $99/year Apple Developer account)

See the main README.md for detailed deployment instructions.

### Customization

Want to customize the app?

**Change article sources:**
- Edit `backend/sources.js` to add/remove RSS feeds

**Change curation prompt:**
- Edit `backend/curator.js` to modify how Claude selects articles

**Change UI colors:**
- Edit `app/App.js` to customize light/dark themes

**Add new categories:**
- Add to `backend/sources.js`
- Add to `app/src/constants/categories.js`

## Daily Workflow

1. **Morning**: Open app to see your curated articles
2. **Read**: Tap cards to read full articles
3. **Refresh**: Pull down anytime for fresh articles (if cache is stale)
4. **Backend**: Keep running 24/7 or restart when needed

The backend can run continuously, or you can start it only when you want to use the app.

## Support

If you run into issues:

1. Check this guide's Troubleshooting section
2. Review backend logs in the terminal
3. Check `backend/README.md` and main `README.md` for more details
4. Verify all prerequisites are installed correctly

## Summary

You now have a fully functional personalized news app! 🎉

- ✅ Backend server running on your computer
- ✅ Mobile app running on your iPhone via Expo Go
- ✅ Claude AI curating your daily articles
- ✅ 4 categories: AI/Tech, Health, Stock Trading, Dogs

Enjoy your daily dose of must-read articles!
