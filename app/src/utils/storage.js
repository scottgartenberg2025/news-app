import AsyncStorage from '@react-native-async-storage/async-storage';

const ARTICLES_KEY = '@news_app_articles';
const TIMESTAMP_KEY = '@news_app_timestamp';

// Cache duration in milliseconds (12 hours)
const CACHE_DURATION = 12 * 60 * 60 * 1000;

export const StorageService = {
  // Save articles to storage
  async saveArticles(articles) {
    try {
      const timestamp = Date.now();
      await AsyncStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
      await AsyncStorage.setItem(TIMESTAMP_KEY, timestamp.toString());
      console.log('Articles saved to storage');
    } catch (error) {
      console.error('Error saving articles:', error);
    }
  },

  // Get articles from storage
  async getArticles() {
    try {
      const articlesJson = await AsyncStorage.getItem(ARTICLES_KEY);
      const timestampStr = await AsyncStorage.getItem(TIMESTAMP_KEY);

      if (!articlesJson || !timestampStr) {
        return null;
      }

      const timestamp = parseInt(timestampStr);
      const age = Date.now() - timestamp;

      // Check if cache is still fresh
      if (age > CACHE_DURATION) {
        console.log('Cache is stale, clearing...');
        await this.clearArticles();
        return null;
      }

      console.log('Loaded articles from cache');
      return JSON.parse(articlesJson);
    } catch (error) {
      console.error('Error loading articles:', error);
      return null;
    }
  },

  // Clear cached articles
  async clearArticles() {
    try {
      await AsyncStorage.removeItem(ARTICLES_KEY);
      await AsyncStorage.removeItem(TIMESTAMP_KEY);
      console.log('Cache cleared');
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  },

  // Check if cache exists and is fresh
  async isCacheFresh() {
    try {
      const timestampStr = await AsyncStorage.getItem(TIMESTAMP_KEY);
      if (!timestampStr) return false;

      const timestamp = parseInt(timestampStr);
      const age = Date.now() - timestamp;

      return age <= CACHE_DURATION;
    } catch (error) {
      return false;
    }
  }
};
