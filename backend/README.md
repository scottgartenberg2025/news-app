# News App Backend

Backend service for the personalized news curation app. Fetches articles from multiple sources and uses Claude AI to select the best "must-read" article for each category.

## Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=your_actual_api_key_here
PORT=3000
NODE_ENV=development
CACHE_DURATION=12
```

### 3. Get Your Anthropic API Key

1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy it to your `.env` file

## Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Get All Curated Articles

```
GET /api/articles
```

Returns the best article for each of the 4 categories (AI/Tech, Health/Medicine, Stock Trading, Dogs).

**Response:**
```json
{
  "articles": {
    "ai-tech": { ... },
    "health-medicine": { ... },
    "stock-trading": { ... },
    "dogs": { ... }
  },
  "cached": false,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### Get Article for Specific Category

```
GET /api/articles/:category
```

Categories: `ai-tech`, `health-medicine`, `stock-trading`, `dogs`

### Force Refresh

```
POST /api/refresh
```

Clears the cache and fetches fresh articles.

### Health Check

```
GET /health
```

Returns server status and cache information.

## How It Works

1. **Fetch**: Server fetches 20-30 recent articles from RSS feeds and APIs for each category
2. **Filter**: Removes articles from known paywalled domains
3. **Curate**: Claude AI analyzes all articles and selects the single best "must-read" for each category
4. **Cache**: Results are cached for 12 hours to minimize API costs
5. **Serve**: Mobile app retrieves the curated articles via REST API

## Cost Optimization

- Uses Claude Haiku (cheapest model) for curation
- Caches results for 12 hours
- Estimated cost: ~$0.15-0.50/month for daily usage
- Well under the $3-5/month budget

## Article Sources

### AI/Tech
- TechCrunch
- Y Combinator Blog
- Andreessen Horowitz Blog
- Sequoia Capital Blog
- Hacker News

### Health/Medicine
- Medical News Today
- NIH News
- Science Daily Health
- Pediatrics Journal

### Stock Trading
- Yahoo Finance
- MarketWatch
- Investopedia
- Seeking Alpha

### Dogs
- American Kennel Club
- Rover Blog
- Dogster
- The Bark

## Troubleshooting

### "ANTHROPIC_API_KEY not set" Warning

Make sure you've created a `.env` file with your API key.

### RSS Feed Errors

Some feeds may occasionally be unavailable. The server will continue with other sources.

### Port Already in Use

Change the `PORT` in your `.env` file to a different number (e.g., 3001).

## Development

### Adding New Sources

Edit `sources.js` to add new RSS feeds or APIs for any category.

### Adjusting Curation Prompt

Edit `curator.js` to modify how Claude selects articles.

### Cache Duration

Change `CACHE_DURATION` in `.env` (in hours).
