# Daily Must-Read News App

A personalized iOS mobile app that delivers one high-quality, non-paywalled "must-read" article per day for each of 4 interest areas:
- 🤖 AI/Tech (startup-focused)
- ❤️ Health/Medicine
- 📈 Stock Trading
- 🐕 Dogs

Built with React Native + Expo and powered by Claude AI for intelligent curation.

## Features

- ✨ **AI-Curated Content**: Claude AI selects the single best article from 20-30 sources per category
- 🚫 **No Paywalls**: Automatically filters out paywalled articles
- 🎨 **Modern UI**: Clean card-based design with Material Design components
- 🌓 **Dark Mode**: Automatically follows system preference
- 💾 **Smart Caching**: Articles cached for 12 hours, works offline
- 🔄 **Pull to Refresh**: Get fresh articles anytime
- 💰 **Budget-Friendly**: ~$0.15-0.50/month in API costs

## Project Structure

```
news-app/
├── backend/          # Node.js backend service
│   ├── server.js     # Express API server
│   ├── fetcher.js    # Article fetching logic
│   ├── curator.js    # Claude AI curation
│   └── sources.js    # RSS feeds & sources
└── app/              # React Native mobile app
    ├── App.js        # Main app component
    └── src/
        ├── screens/      # HomeScreen
        ├── components/   # ArticleCard
        ├── services/     # API client
        └── utils/        # Storage utilities
```

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=your_api_key_here
```

Get your API key at: https://console.anthropic.com/

Start the backend:
```bash
npm start
```

The server will run on `http://localhost:3000`

### 2. Mobile App Setup

```bash
cd app
npm install
npx expo start
```

Scan the QR code with the Expo Go app on your iPhone.

### 3. Configure Backend URL

**Important**: For testing on a physical device, you need to update the API URL in `app/src/services/api.js`.

Find your computer's local IP address:
- Mac: System Settings → Network → Your IP (e.g., 192.168.1.100)
- Windows: Open Command Prompt → `ipconfig` → IPv4 Address

Then update `app/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://192.168.1.100:3000'; // Use your actual local IP
```

Make sure your phone and computer are on the same WiFi network!

## How It Works

1. **Backend** fetches 20-30 recent articles from RSS feeds and APIs for each category
2. **Filters** out articles from known paywalled domains (WSJ, NYT, etc.)
3. **Claude AI** analyzes all articles and selects the single best "must-read" for each category
4. **Caches** results for 12 hours to minimize API costs
5. **Mobile app** displays the 4 curated articles in a beautiful card-based UI
6. **Tap a card** to open the full article in your browser

## Article Sources

### AI/Tech
- TechCrunch, Y Combinator Blog, a16z Blog, Sequoia Capital Blog, Hacker News

### Health/Medicine
- Medical News Today, NIH News, Science Daily Health, Pediatrics Journal

### Stock Trading
- Yahoo Finance, MarketWatch, Investopedia, Seeking Alpha

### Dogs
- American Kennel Club, Rover Blog, Dogster, The Bark

## API Endpoints

- `GET /api/articles` - Get all curated articles
- `GET /api/articles/:category` - Get article for specific category
- `POST /api/refresh` - Force refresh articles
- `GET /health` - Health check

## Development

### Backend Development

```bash
cd backend
npm run dev  # Auto-reloads on changes
```

### Mobile Development

```bash
cd app
npx expo start
```

Press:
- `i` - Open iOS simulator
- `r` - Reload app
- `m` - Open dev menu

## Deployment

### Backend Deployment Options

**Railway (Recommended - Free Tier)**
1. Create account at https://railway.app
2. Connect your GitHub repo
3. Add `ANTHROPIC_API_KEY` environment variable
4. Deploy!

**Render (Free Tier)**
1. Create account at https://render.com
2. Create new Web Service
3. Connect repo, add environment variables
4. Deploy!

**Vercel (Serverless)**
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in backend directory
3. Add environment variables in dashboard

### Mobile App Deployment

**TestFlight (Beta Testing)**
1. Install EAS CLI: `npm install -g eas-cli`
2. Run `eas build --platform ios`
3. Submit to TestFlight

**App Store (Production)**
1. Requires Apple Developer Account ($99/year)
2. Build with EAS: `eas build --platform ios --profile production`
3. Submit: `eas submit --platform ios`

## Troubleshooting

### Backend Issues

**"ANTHROPIC_API_KEY not set"**
- Make sure `.env` file exists in `backend/` directory
- Check that the API key is properly formatted

**"Port 3000 already in use"**
- Change `PORT=3001` in `.env` file
- Update `API_BASE_URL` in mobile app

### Mobile App Issues

**"Network request failed"**
- Make sure backend is running
- Check that `API_BASE_URL` matches your local IP
- Verify phone and computer are on same WiFi

**"Failed to load articles"**
- Pull down to refresh
- Check backend logs for errors
- Verify API key is valid

**Articles not updating**
- Pull down to refresh (clears 12-hour cache)
- Or use `POST /api/refresh` endpoint

## Cost Estimate

- Claude Haiku API: ~$0.25 per 1M input tokens
- Daily usage: 4 curations × 30 days = 120 API calls/month
- Estimated: ~600k tokens/month = **$0.15-0.50/month**
- Well under $5/month budget ✅

## Future Enhancements

- [ ] Customize interest categories
- [ ] Save articles for later
- [ ] Article reading history
- [ ] Share articles
- [ ] Push notifications
- [ ] Read articles in-app (instead of browser)

## Tech Stack

- **Frontend**: React Native, Expo, React Native Paper
- **Backend**: Node.js, Express
- **AI**: Claude 4.5 Haiku (Anthropic)
- **Storage**: AsyncStorage (local caching)
- **Deployment**: Railway/Render (backend), Expo EAS (mobile)

## License

MIT

## Support

Having issues? Check the README files in `backend/` and `app/` directories for detailed setup instructions.

---

Built with ❤️ using Claude AI
