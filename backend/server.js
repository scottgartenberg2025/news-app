require('dotenv').config();
const express = require('express');
const cors = require('cors');
const NodeCache = require('node-cache');
const { fetchCategoryArticles, fetchAllArticles } = require('./fetcher');
const { curateArticle, curateAllArticles } = require('./curator');

const app = express();
const PORT = process.env.PORT || 3000;

// Cache configuration (default 12 hours)
const CACHE_DURATION = (process.env.CACHE_DURATION || 12) * 3600; // Convert hours to seconds
const cache = new NodeCache({ stdTTL: CACHE_DURATION });

// Middleware
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    cache: {
      keys: cache.keys(),
      stats: cache.getStats()
    }
  });
});

// Get curated articles for all categories
app.get('/api/articles', async (req, res) => {
  try {
    const cacheKey = 'all_articles';
    const cached = cache.get(cacheKey);

    if (cached) {
      console.log('Returning cached articles for all categories');
      return res.json({
        articles: cached,
        cached: true,
        timestamp: new Date().toISOString()
      });
    }

    console.log('Fetching and curating articles for all categories...');

    // Fetch articles from all sources
    const articlesByCategory = await fetchAllArticles();

    // Curate the best article for each category using AI
    const curatedArticles = await curateAllArticles(articlesByCategory);

    // Cache the results
    cache.set(cacheKey, curatedArticles);

    res.json({
      articles: curatedArticles,
      cached: false,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({
      error: 'Failed to fetch articles',
      message: error.message
    });
  }
});

// Get curated article for a specific category
app.get('/api/articles/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const cacheKey = `article_${category}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      console.log(`Returning cached article for ${category}`);
      return res.json({
        article: cached,
        category,
        cached: true,
        timestamp: new Date().toISOString()
      });
    }

    console.log(`Fetching and curating article for ${category}...`);

    // Fetch articles for the category
    const articles = await fetchCategoryArticles(category);

    if (articles.length === 0) {
      return res.status(404).json({
        error: 'No articles found',
        category
      });
    }

    // Curate the best article using AI
    const curatedArticle = await curateArticle(category, articles);

    // Cache the result
    cache.set(cacheKey, curatedArticle);

    res.json({
      article: curatedArticle,
      category,
      cached: false,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error(`Error fetching article for ${req.params.category}:`, error);
    res.status(500).json({
      error: 'Failed to fetch article',
      message: error.message
    });
  }
});

// Force refresh - clear cache and fetch new articles
app.post('/api/refresh', async (req, res) => {
  try {
    console.log('Clearing cache and refreshing articles...');
    cache.flushAll();

    const articlesByCategory = await fetchAllArticles();
    const curatedArticles = await curateAllArticles(articlesByCategory);

    // Cache the new results
    cache.set('all_articles', curatedArticles);

    res.json({
      articles: curatedArticles,
      cached: false,
      refreshed: true,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error refreshing articles:', error);
    res.status(500).json({
      error: 'Failed to refresh articles',
      message: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 News App Backend Server running on port ${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/articles`);
  console.log(`💚 Health check: http://localhost:${PORT}/health\n`);

  // Check for API key
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠️  WARNING: ANTHROPIC_API_KEY not set in environment variables!');
    console.warn('   Please create a .env file with your API key.\n');
  }
});
