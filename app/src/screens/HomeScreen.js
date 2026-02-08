import React, { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, StyleSheet, RefreshControl, Alert } from 'react-native';
import { Text, Appbar, ActivityIndicator, Snackbar, useTheme } from 'react-native-paper';
import * as WebBrowser from 'expo-web-browser';
import ArticleCard from '../components/ArticleCard';
import { ApiService } from '../services/api';
import { StorageService } from '../utils/storage';
import { CATEGORY_ORDER } from '../constants/categories';
import { isWeb } from '../utils/platform';

export default function HomeScreen() {
  const theme = useTheme();
  const [articles, setArticles] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Load articles on mount
  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      setError(null);

      // Try to load from cache first
      const cachedArticles = await StorageService.getArticles();

      if (cachedArticles) {
        console.log('Using cached articles');
        setArticles(cachedArticles);
        setLoading(false);
        return;
      }

      // Cache miss or stale, fetch from API
      console.log('Cache miss, fetching from API');
      await fetchArticlesFromAPI();
    } catch (err) {
      console.error('Error loading articles:', err);
      setError(err.message);
      showSnackbar('Failed to load articles');
    } finally {
      setLoading(false);
    }
  };

  const fetchArticlesFromAPI = async () => {
    const fetchedArticles = await ApiService.fetchArticles();
    setArticles(fetchedArticles);
    await StorageService.saveArticles(fetchedArticles);
  };

  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);
      setError(null);

      // Clear cache and force fresh fetch
      await StorageService.clearArticles();
      await fetchArticlesFromAPI();

      showSnackbar('Articles refreshed!');
    } catch (err) {
      console.error('Error refreshing:', err);
      setError(err.message);
      showSnackbar('Failed to refresh articles');
    } finally {
      setRefreshing(false);
    }
  }, []);

  const handleArticlePress = async (article) => {
    if (!article || !article.link) {
      showSnackbar('Article link not available');
      return;
    }

    try {
      if (isWeb) {
        window.open(article.link, '_blank');
      } else {
        await WebBrowser.openBrowserAsync(article.link);
      }
    } catch (err) {
      console.error('Error opening article:', err);
      showSnackbar('Failed to open article');
    }
  };

  const showSnackbar = (message) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Appbar.Header>
          <Appbar.Content title="Daily Must-Read" />
          {isWeb && (
            <Appbar.Action
              icon="refresh"
              onPress={onRefresh}
              disabled={refreshing}
            />
          )}
        </Appbar.Header>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" />
          <Text variant="bodyLarge" style={{ marginTop: 16 }}>
            Curating your articles...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content title="Daily Must-Read" />
        {isWeb && (
          <Appbar.Action
            icon="refresh"
            onPress={onRefresh}
            disabled={refreshing}
          />
        )}
      </Appbar.Header>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          !isWeb ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[theme.colors.primary]}
            />
          ) : undefined
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text variant="headlineSmall" style={styles.headerTitle}>
            Today's Must-Read Articles
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceDisabled }}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            })}
          </Text>
        </View>

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text variant="bodyMedium" style={{ color: theme.colors.error }}>
              ⚠️ {error}
            </Text>
          </View>
        )}

        {/* Article Cards */}
        {CATEGORY_ORDER.map(category => (
          <ArticleCard
            key={category}
            category={category}
            article={articles[category]}
            onPress={() => handleArticlePress(articles[category])}
          />
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceDisabled, textAlign: 'center' }}>
            {isWeb ? 'Click refresh button to update' : 'Pull down to refresh'} • Articles update every 12 hours
          </Text>
        </View>
      </ScrollView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'OK',
          onPress: () => setSnackbarVisible(false),
        }}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 16,
    paddingTop: 24,
    paddingBottom: 16,
  },
  headerTitle: {
    fontWeight: '700',
    marginBottom: 4,
  },
  errorContainer: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#ffebee',
  },
  footer: {
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
});
