# ⚡ Quick Start Guide

Get your news app running in under 5 minutes!

## Prerequisites

- ✅ Node.js installed (v18+)
- ✅ Expo Go app on iPhone
- ✅ Anthropic API key from https://console.anthropic.com/

## 🚀 Three Simple Steps

### Step 1: Start Backend (2 minutes)

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
npm start
```

Keep this terminal running!

### Step 2: Configure & Start App (2 minutes)

In a new terminal:

```bash
cd app
npm install
# Edit app/src/services/api.js and set API_BASE_URL to http://YOUR_LOCAL_IP:3000
npx expo start
```

**Find your local IP:**
- Mac: System Settings → Network → Your IP
- Windows: Command Prompt → `ipconfig`

**Important**: Phone and computer must be on same WiFi!

### Step 3: Open on iPhone (1 minute)

1. Open Expo Go app
2. Scan the QR code
3. Wait for articles to load
4. Enjoy your curated news! 🎉

## 📱 Usage

- **Tap card** → Open article
- **Pull down** → Refresh articles
- **Dark mode** → Follows system setting

## 🆘 Quick Fixes

**"Network request failed"**
- Check backend is running
- Verify API_BASE_URL has correct IP
- Ensure same WiFi network

**"ANTHROPIC_API_KEY not set"**
- Create `.env` file in backend folder
- Add your API key
- Restart backend

**Need more help?**
- See `SETUP_GUIDE.md` for detailed instructions
- Check `backend/README.md` for backend details
- Review main `README.md` for full documentation

## 📊 File Structure

```
news-app/
├── backend/              # Node.js API server
│   ├── server.js         # Express server
│   ├── fetcher.js        # Article fetching
│   ├── curator.js        # AI curation
│   ├── sources.js        # RSS feeds config
│   └── package.json
└── app/                  # React Native mobile app
    ├── App.js            # Main entry point
    ├── app.json          # Expo config
    └── src/
        ├── screens/      # HomeScreen
        ├── components/   # ArticleCard
        ├── services/     # API client
        ├── utils/        # Storage
        └── constants/    # Categories
```

## 🎯 What You Get

✨ **4 curated articles daily:**
- 🤖 AI/Tech startups
- ❤️ Health/Medicine
- 📈 Stock Trading
- 🐕 Dogs

Powered by Claude AI • No paywalls • ~$0.50/month

---

Ready to dive deeper? Check out `SETUP_GUIDE.md` for complete instructions!
