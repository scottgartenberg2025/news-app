import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, IconButton, useTheme } from 'react-native-paper';
import { CATEGORIES } from '../constants/categories';

export default function ArticleCard({ category, article, onPress }) {
  const theme = useTheme();
  const categoryInfo = CATEGORIES[category];

  if (!article) {
    return (
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <View style={styles.header}>
            <IconButton
              icon={categoryInfo.icon}
              size={24}
              iconColor={categoryInfo.color}
            />
            <Text variant="titleMedium" style={{ color: categoryInfo.color }}>
              {categoryInfo.name}
            </Text>
          </View>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceDisabled }}>
            No article available
          </Text>
        </Card.Content>
      </Card>
    );
  }

  // Estimate reading time (rough: 200 words per minute, ~5 words per sentence)
  const wordCount = article.title.split(' ').length +
                    (article.contentSnippet?.split(' ').length || 0);
  const readingTime = Math.max(1, Math.round(wordCount / 200));

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          {/* Category Header */}
          <View style={styles.header}>
            <IconButton
              icon={categoryInfo.icon}
              size={24}
              iconColor={categoryInfo.color}
            />
            <Text variant="titleMedium" style={{ color: categoryInfo.color, flex: 1 }}>
              {categoryInfo.name}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceDisabled }}>
              {readingTime} min read
            </Text>
          </View>

          {/* Article Title */}
          <Text
            variant="titleLarge"
            style={styles.title}
            numberOfLines={3}
          >
            {article.title}
          </Text>

          {/* Source and Date */}
          <View style={styles.metadata}>
            <Text variant="bodySmall" style={{ color: theme.colors.primary }}>
              {article.source}
            </Text>
            {article.pubDate && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceDisabled }}>
                • {formatDate(article.pubDate)}
              </Text>
            )}
          </View>

          {/* Snippet */}
          {article.contentSnippet && (
            <Text
              variant="bodyMedium"
              style={styles.snippet}
              numberOfLines={2}
            >
              {article.contentSnippet}
            </Text>
          )}

          {/* Read More */}
          <View style={styles.footer}>
            <Text variant="labelLarge" style={{ color: categoryInfo.color }}>
              Read Article →
            </Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginLeft: -8,
  },
  title: {
    marginBottom: 8,
    fontWeight: '600',
    lineHeight: 28,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  snippet: {
    marginBottom: 12,
    lineHeight: 20,
    opacity: 0.8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});
