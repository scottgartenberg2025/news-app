# Daily Must-Read News App - Project Overview

## 🎯 Project Goals

Build an iOS mobile app that delivers **one high-quality, non-paywalled "must-read" article per day** for 4 interest areas:

1. 🤖 **AI/Tech** - Startups, innovation, venture capital
2. ❤️ **Health/Medicine** - Medical research, wellness, healthcare
3. 📈 **Stock Trading** - Markets, investing, finance
4. 🐕 **Dogs** - Pet care, training, health

**Key Requirements:**
- Simple, modern UI
- No development experience required to use
- Budget: $3-5/month for AI costs
- Fast to build and deploy

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│         Mobile App (React Native)           │
│                                             │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐    │
│  │ AI/Tech │  │  Health │  │ Trading │    │
│  └─────────┘  └─────────┘  └─────────┘    │
│  ┌─────────┐                               │
│  │  Dogs   │  Article Cards with Tap       │
│  └─────────┘                               │
│                                             │
│  • Pull-to-refresh                         │
│  • Dark mode support                       │
│  • Offline caching (12h)                   │
└─────────────────────────────────────────────┘
                     ↓
              HTTP REST API
                     ↓
┌─────────────────────────────────────────────┐
│      Backend Service (Node.js/Express)      │
│                                             │
│  ┌──────────────┐    ┌─────────────────┐   │
│  │   Fetcher    │    │    Curator      │   │
│  │              │ →  │  (Claude AI)    │   │
│  │ 20-30 RSS    │    │                 │   │
│  │ articles per │    │ Selects best    │   │
│  │ category     │    │ article         │   │
│  └──────────────┘    └─────────────────┘   │
│                                             │
│  • Paywall filtering                       │
│  • 12-hour caching                         │
│  • Cost optimization                       │
└─────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────┐
│          Article Sources (Free)             │
│                                             │
│  RSS Feeds + APIs:                          │
│  • TechCrunch, Hacker News, YC Blog         │
│  • Medical News Today, NIH, Science Daily   │
│  • Yahoo Finance, MarketWatch, Investopedia │
│  • AKC, Rover, Dogster, The Bark           │
└─────────────────────────────────────────────┘
```

## 📂 Project Structure

```
news-app/
│
├── 📄 README.md              # Main project documentation
├── 📄 QUICKSTART.md          # 5-minute setup guide
├── 📄 SETUP_GUIDE.md         # Detailed setup instructions
├── 📄 CHECKLIST.md           # Step-by-step checklist
├── 📄 .gitignore             # Git ignore rules
│
├── 📁 backend/               # Node.js Backend Service
│   ├── 📄 package.json       # Dependencies
│   ├── 📄 server.js          # Express API server (main)
│   ├── 📄 sources.js         # RSS feeds configuration
│   ├── 📄 fetcher.js         # Article fetching logic
│   ├── 📄 curator.js         # Claude AI curation
│   ├── 📄 .env.example       # Environment template
│   ├── 📄 .env               # Your API keys (gitignored)
│   └── 📄 README.md          # Backend documentation
│
└── 📁 app/                   # React Native Mobile App
    ├── 📄 package.json       # Dependencies
    ├── 📄 app.json           # Expo configuration
    ├── 📄 App.js             # Main entry point
    ├── 📄 babel.config.js    # Babel configuration
    │
    └── 📁 src/
        ├── 📁 screens/
        │   └── 📄 HomeScreen.js        # Main screen with articles
        │
        ├── 📁 components/
        │   └── 📄 ArticleCard.js       # Article display card
        │
        ├── 📁 services/
        │   └── 📄 api.js               # Backend API client
        │
        ├── 📁 utils/
        │   └── 📄 storage.js           # Local caching
        │
        └── 📁 constants/
            └── 📄 categories.js        # Category definitions
```

## 🔄 Data Flow

### 1. App Startup
```
User opens app
    ↓
Check AsyncStorage for cached articles
    ↓
If fresh (< 12h) → Display cached articles
If stale or missing → Fetch from API
```

### 2. Article Fetching & Curation
```
Backend receives request
    ↓
Fetch 20-30 articles per category from RSS feeds
    ↓
Filter out paywalled domains
    ↓
Send to Claude AI with curation prompt
    ↓
Claude selects THE ONE best article per category
    ↓
Return 4 curated articles (one per category)
    ↓
Cache for 12 hours
```

### 3. User Interaction
```
User sees 4 article cards
    ↓
Tap card → Open article in browser
Pull down → Force refresh (clear cache + re-fetch)
```

## 🎨 UI Design

**Home Screen:**
- App header: "Daily Must-Read"
- Current date display
- 4 elevated cards (Material Design)
- Each card shows:
  - Category icon & name (colored)
  - Article title (bold, 3 lines max)
  - Source name (colored link)
  - Publication date (relative time)
  - Brief excerpt (2 lines)
  - Reading time estimate
  - "Read Article →" prompt

**Design Features:**
- Clean, modern card-based layout
- Color-coded categories
- Smooth animations
- Pull-to-refresh indicator
- Loading states
- Error handling
- Dark mode support

**Color Scheme:**

| Category | Light Mode | Dark Mode | Icon |
|----------|-----------|-----------|------|
| AI/Tech | Blue #2196F3 | Light Blue #64B5F6 | chip |
| Health | Pink #E91E63 | Light Pink #F06292 | heart-pulse |
| Trading | Green #4CAF50 | Light Green #81C784 | chart-line |
| Dogs | Orange #FF9800 | Light Orange #FFB74D | dog |

## 💻 Tech Stack

### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **AI**: Anthropic Claude Haiku 4.5
- **RSS Parser**: rss-parser
- **Caching**: node-cache
- **HTTP Client**: node-fetch

### Frontend
- **Framework**: React Native
- **Platform**: Expo (v52)
- **UI Library**: React Native Paper (Material Design)
- **Navigation**: React Navigation
- **Storage**: AsyncStorage
- **Browser**: expo-web-browser

### Development Tools
- **Package Manager**: npm
- **Testing**: Expo Go app
- **Version Control**: Git

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check & cache stats |
| GET | `/api/articles` | Get all 4 curated articles |
| GET | `/api/articles/:category` | Get article for specific category |
| POST | `/api/refresh` | Force refresh (clear cache) |

**Response Format:**
```json
{
  "articles": {
    "ai-tech": {
      "title": "...",
      "link": "...",
      "source": "TechCrunch",
      "pubDate": "...",
      "contentSnippet": "..."
    },
    "health-medicine": { ... },
    "stock-trading": { ... },
    "dogs": { ... }
  },
  "cached": false,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 💰 Cost Analysis

**Claude API Usage:**
- Model: Claude Haiku 4.5 (~$0.25 per 1M input tokens)
- Frequency: 4 curations per day (one per category)
- Token usage: ~5,000 tokens per curation
- Daily: 4 × 5,000 = 20,000 tokens
- Monthly: 20,000 × 30 = 600,000 tokens

**Monthly Cost Estimate:**
- API: 600k tokens × $0.25/M = **~$0.15/month**
- Backend hosting: **Free tier** (Railway/Render)
- Mobile app: **Free** (Expo Go for testing)

**Total: ~$0.15-0.50/month** ✅ (well under $5 budget)

## 🚀 Deployment Options

### Backend

| Platform | Free Tier | Ease | Notes |
|----------|-----------|------|-------|
| Railway | ✅ 500h/month | ⭐⭐⭐ | Best for beginners |
| Render | ✅ 750h/month | ⭐⭐⭐ | Auto-deploy from Git |
| Vercel | ✅ Serverless | ⭐⭐ | Great for Node.js |

### Mobile App

| Option | Cost | Ease | Notes |
|--------|------|------|-------|
| Expo Go | Free | ⭐⭐⭐ | Development only |
| TestFlight | Free | ⭐⭐ | Beta testing (100 users) |
| App Store | $99/year | ⭐ | Full public release |

## 📈 Performance

**Initial Load:**
- First launch: 10-20 seconds (fetching + AI curation)
- Subsequent: Instant (cached)

**Refresh:**
- Pull-to-refresh: 10-20 seconds
- Auto-refresh: Every 12 hours

**Network Usage:**
- Minimal (only 4 articles per day)
- ~100-200 KB per fetch
- Works offline with cached articles

## 🔒 Security

**API Keys:**
- Stored in `.env` (gitignored)
- Never committed to repository
- Backend only, not exposed to mobile app

**Paywall Detection:**
- Blacklist of known paywalled domains
- Filters before sending to AI
- Reduces wasted API calls

## 🧪 Testing Strategy

**Backend Testing:**
```bash
curl http://localhost:3000/health
curl http://localhost:3000/api/articles
```

**Mobile Testing:**
- Expo Go on physical iPhone
- Test pull-to-refresh
- Test article opening
- Test dark mode
- Test offline mode

## 📚 Documentation

| File | Purpose | Audience |
|------|---------|----------|
| `README.md` | Project overview & features | All users |
| `QUICKSTART.md` | 5-minute setup | Beginners |
| `SETUP_GUIDE.md` | Detailed instructions | First-time users |
| `CHECKLIST.md` | Step-by-step verification | All users |
| `PROJECT_OVERVIEW.md` | Technical details | Developers |
| `backend/README.md` | Backend specifics | Backend work |

## 🎯 Success Metrics

✅ **Complete when:**
- Backend runs without errors
- Mobile app displays on iPhone
- 4 curated articles load correctly
- Articles open in browser
- Pull-to-refresh works
- Dark mode functions
- Costs stay under $1/month

## 🔮 Future Enhancements

**Phase 2 Ideas:**
- [ ] Custom category selection
- [ ] Save articles for later
- [ ] Article reading history
- [ ] Share articles with friends
- [ ] Push notifications (daily digest)
- [ ] In-app article reader (WebView)
- [ ] Search past articles
- [ ] Favorite sources

**Phase 3 Ideas:**
- [ ] Multiple users/profiles
- [ ] AI-powered article summaries
- [ ] Podcast recommendations
- [ ] Social features (comments, likes)
- [ ] Analytics dashboard

## 📞 Support Resources

**Documentation:**
- Main README for overview
- SETUP_GUIDE for detailed setup
- QUICKSTART for fast setup
- Backend README for API details

**External Resources:**
- Expo docs: https://docs.expo.dev/
- React Native Paper: https://callstack.github.io/react-native-paper/
- Anthropic API: https://docs.anthropic.com/
- Node.js docs: https://nodejs.org/docs/

**Troubleshooting:**
- Check SETUP_GUIDE troubleshooting section
- Review backend terminal logs
- Check mobile app console (Dev Menu)
- Verify API key and credits

---

## 🎉 Quick Links

- **Start Here**: `QUICKSTART.md` (5 min setup)
- **Detailed Setup**: `SETUP_GUIDE.md` (step-by-step)
- **Track Progress**: `CHECKLIST.md` (verify each step)
- **Backend Details**: `backend/README.md`
- **Main Docs**: `README.md`

**Ready to begin?** Open `QUICKSTART.md` and start building! 🚀
