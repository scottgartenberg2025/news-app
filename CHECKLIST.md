# Implementation Checklist ✅

Use this checklist to track your setup progress!

## 📋 Pre-Setup

- [ ] Node.js v18+ installed
  - Test: Open Terminal and run `node --version`
- [ ] Expo Go app installed on iPhone
  - Download from App Store
- [ ] Anthropic API key obtained
  - Sign up at https://console.anthropic.com/
  - Navigate to API Keys and create new key

## 🔧 Backend Setup

- [ ] Navigate to backend folder: `cd backend`
- [ ] Install dependencies: `npm install`
- [ ] Create `.env` file from template: `cp .env.example .env`
- [ ] Add Anthropic API key to `.env` file
- [ ] Start backend server: `npm start`
- [ ] Verify server is running at http://localhost:3000
- [ ] Test health endpoint: `curl http://localhost:3000/health`
- [ ] Keep backend terminal window open

## 📱 Mobile App Setup

- [ ] Open new terminal window
- [ ] Navigate to app folder: `cd app`
- [ ] Install dependencies: `npm install`
- [ ] Find your local IP address:
  - Mac: System Settings → Network
  - Windows: Command Prompt → `ipconfig`
  - Write it down: `_____._____._____._____ `
- [ ] Edit `app/src/services/api.js`
- [ ] Update `API_BASE_URL` to `http://YOUR_IP:3000`
- [ ] Verify phone and computer on same WiFi network
- [ ] Start Expo: `npx expo start`
- [ ] Open Expo Go app on iPhone
- [ ] Scan QR code from terminal
- [ ] Wait for app to load

## ✅ First Run Verification

- [ ] App shows "Curating your articles..." loading screen
- [ ] Backend terminal shows article fetching logs
- [ ] App displays 4 article cards:
  - [ ] AI/Tech card with blue icon
  - [ ] Health/Medicine card with pink icon
  - [ ] Stock Trading card with green icon
  - [ ] Dogs card with orange icon
- [ ] Each card shows article title, source, and snippet
- [ ] Tap a card → Article opens in browser
- [ ] Pull down → Articles refresh (after cache expires)
- [ ] Dark mode works (toggle in iPhone settings)

## 🐛 Troubleshooting Checklist

If something doesn't work, check:

### Backend Issues
- [ ] `.env` file exists in backend folder
- [ ] API key is correctly formatted (no spaces/quotes)
- [ ] Backend terminal shows no errors
- [ ] Port 3000 is not already in use
- [ ] Internet connection is active

### Mobile App Issues
- [ ] Backend is running (check terminal)
- [ ] `API_BASE_URL` has correct IP address
- [ ] Phone and computer on same WiFi
- [ ] Expo Go app is up to date
- [ ] Try reloading: Shake phone → "Reload"

### API Issues
- [ ] API key is valid
- [ ] You have API credits remaining
- [ ] Check usage at https://console.anthropic.com/

## 📊 Testing Features

Once running, test these features:

- [ ] Pull-to-refresh works
- [ ] Articles open in browser when tapped
- [ ] Dark mode switches correctly
- [ ] App works offline with cached articles
- [ ] Loading states display properly
- [ ] Error messages are clear

## 🚀 Optional: Deployment

Ready to deploy? Check these options:

### Backend Deployment
- [ ] Choose platform (Railway/Render/Vercel)
- [ ] Create account
- [ ] Connect GitHub repo (optional)
- [ ] Add `ANTHROPIC_API_KEY` environment variable
- [ ] Deploy and get production URL
- [ ] Update mobile app `API_BASE_URL` to production URL

### Mobile App Deployment
- [ ] Install EAS CLI: `npm install -g eas-cli`
- [ ] Create Expo account
- [ ] Build for TestFlight: `eas build --platform ios`
- [ ] Or submit to App Store (requires $99/year Apple Developer account)

## 📈 Customization Checklist

Want to customize? You can:

- [ ] Add/remove article sources in `backend/sources.js`
- [ ] Modify AI curation prompt in `backend/curator.js`
- [ ] Change UI colors in `app/App.js` themes
- [ ] Add new categories (update both backend and app)
- [ ] Adjust cache duration in backend `.env`

## 💰 Cost Monitoring

- [ ] Set up usage alerts at https://console.anthropic.com/
- [ ] Monitor daily API usage
- [ ] Expected cost: ~$0.15-0.50/month
- [ ] Set monthly spending limit if desired

## 📚 Documentation Read

- [ ] Read `README.md` (project overview)
- [ ] Read `QUICKSTART.md` (fast setup)
- [ ] Read `SETUP_GUIDE.md` (detailed instructions)
- [ ] Read `backend/README.md` (backend details)

## 🎉 Success Criteria

You're done when:

- ✅ Backend server runs without errors
- ✅ Mobile app loads on iPhone
- ✅ 4 curated articles display correctly
- ✅ Articles open when tapped
- ✅ Pull-to-refresh works
- ✅ Costs are within budget (~$0.50/month)

---

## Need Help?

If stuck, check:
1. This checklist for missed steps
2. `SETUP_GUIDE.md` troubleshooting section
3. Backend terminal logs for errors
4. Mobile app console (shake phone → "Show Dev Menu")

**Congratulations!** 🎉 Once all boxes are checked, your personalized news app is ready!
