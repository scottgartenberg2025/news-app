// API client for backend communication

// Configure your backend URL here
// For local development: http://localhost:3000
// For production: set EXPO_PUBLIC_API_URL environment variable to your deployed backend URL
// For Expo Go testing with local backend: use your computer's local IP (e.g., http://192.168.1.x:3000)
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export const ApiService = {
  // Fetch all curated articles
  async fetchArticles() {
    try {
      console.log('Fetching articles from API...');
      const response = await fetch(`${API_BASE_URL}/api/articles`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('Articles fetched successfully');
      return data.articles;
    } catch (error) {
      console.error('Error fetching articles:', error);
      throw error;
    }
  },

  // Fetch article for specific category
  async fetchCategoryArticle(category) {
    try {
      console.log(`Fetching article for ${category}...`);
      const response = await fetch(`${API_BASE_URL}/api/articles/${category}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return data.article;
    } catch (error) {
      console.error(`Error fetching article for ${category}:`, error);
      throw error;
    }
  },

  // Force refresh articles
  async refreshArticles() {
    try {
      console.log('Forcing article refresh...');
      const response = await fetch(`${API_BASE_URL}/api/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('Articles refreshed successfully');
      return data.articles;
    } catch (error) {
      console.error('Error refreshing articles:', error);
      throw error;
    }
  },

  // Health check
  async checkHealth() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      return response.ok;
    } catch (error) {
      return false;
    }
  }
};
