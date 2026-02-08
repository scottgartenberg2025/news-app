const Parser = require('rss-parser');
const fetch = require('node-fetch');
const { SOURCES, PAYWALLED_DOMAINS } = require('./sources');

const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'NewsApp/1.0'
  }
});

// Check if URL is from a paywalled domain
function isPaywalled(url) {
  if (!url) return true;
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname.toLowerCase();
    return PAYWALLED_DOMAINS.some(domain => hostname.includes(domain));
  } catch (e) {
    return true; // Invalid URL, treat as paywalled
  }
}

// Fetch Hacker News article details
async function fetchHNArticle(id) {
  try {
    const response = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
    const item = await response.json();

    if (!item || item.type !== 'story' || !item.url) {
      return null;
    }

    return {
      title: item.title,
      link: item.url,
      contentSnippet: item.title, // HN doesn't provide descriptions
      source: 'Hacker News',
      pubDate: new Date(item.time * 1000).toISOString(),
      score: item.score || 0
    };
  } catch (error) {
    console.error(`Error fetching HN article ${id}:`, error.message);
    return null;
  }
}

// Fetch articles from Hacker News
async function fetchHackerNews() {
  try {
    const response = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
    const topStoryIds = await response.json();

    // Fetch top 30 stories
    const storyPromises = topStoryIds.slice(0, 30).map(id => fetchHNArticle(id));
    const stories = await Promise.all(storyPromises);

    // Filter out nulls and paywalled articles
    return stories.filter(story => story && !isPaywalled(story.link));
  } catch (error) {
    console.error('Error fetching Hacker News:', error.message);
    return [];
  }
}

// Fetch articles from RSS feed
async function fetchRSS(url, sourceName) {
  try {
    const feed = await parser.parseURL(url);

    return feed.items.slice(0, 20).map(item => ({
      title: item.title,
      link: item.link,
      contentSnippet: item.contentSnippet || item.summary || '',
      source: sourceName,
      pubDate: item.pubDate || item.isoDate,
      content: item.content || ''
    }));
  } catch (error) {
    console.error(`Error fetching RSS from ${url}:`, error.message);
    return [];
  }
}

// Fetch articles for a specific category
async function fetchCategoryArticles(category) {
  const sources = SOURCES[category];
  if (!sources) {
    throw new Error(`Unknown category: ${category}`);
  }

  console.log(`Fetching articles for category: ${category}`);

  const articlePromises = sources.map(async source => {
    if (source.type === 'hackernews') {
      return fetchHackerNews();
    } else if (source.type === 'rss') {
      return fetchRSS(source.url, source.name);
    }
    return [];
  });

  const articleArrays = await Promise.all(articlePromises);
  const allArticles = articleArrays.flat();

  // Filter out paywalled articles
  const filteredArticles = allArticles.filter(article => !isPaywalled(article.link));

  // Sort by date (most recent first)
  filteredArticles.sort((a, b) => {
    const dateA = new Date(a.pubDate || 0);
    const dateB = new Date(b.pubDate || 0);
    return dateB - dateA;
  });

  // Return top 30 most recent articles
  console.log(`Found ${filteredArticles.length} non-paywalled articles for ${category}`);
  return filteredArticles.slice(0, 30);
}

// Fetch articles for all categories
async function fetchAllArticles() {
  const categories = Object.keys(SOURCES);
  const results = {};

  await Promise.all(
    categories.map(async category => {
      results[category] = await fetchCategoryArticles(category);
    })
  );

  return results;
}

module.exports = {
  fetchCategoryArticles,
  fetchAllArticles
};
