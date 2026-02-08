const Anthropic = require('@anthropic-ai/sdk');
const { CATEGORY_DESCRIPTIONS } = require('./sources');
const { getCurationPrompt } = require('./preferences');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Format articles for Claude prompt
function formatArticlesForPrompt(articles) {
  return articles.map((article, index) => {
    return `${index + 1}. Title: ${article.title}
   Source: ${article.source}
   Snippet: ${article.contentSnippet?.substring(0, 200) || 'No description available'}
   URL: ${article.link}
`;
  }).join('\n');
}

// Curate the best article from a list using Claude
async function curateArticle(category, articles) {
  if (!articles || articles.length === 0) {
    throw new Error(`No articles available for category: ${category}`);
  }

  const formattedArticles = formatArticlesForPrompt(articles);

  // Get personalized curation prompt based on user preferences
  const prompt = getCurationPrompt(category, formattedArticles);

  try {
    console.log(`Curating article for ${category} from ${articles.length} options using personalized preferences...`);

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929', // Using Sonnet for better preference matching
      max_tokens: 10,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    const responseText = message.content[0].text.trim();
    const articleNumber = parseInt(responseText);

    if (isNaN(articleNumber) || articleNumber < 1 || articleNumber > articles.length) {
      console.error(`Invalid article number: ${responseText}. Defaulting to first article.`);
      return articles[0];
    }

    const selectedArticle = articles[articleNumber - 1];
    console.log(`✓ Selected article ${articleNumber} for ${category}: ${selectedArticle.title}`);

    return selectedArticle;
  } catch (error) {
    console.error(`Error curating article for ${category}:`, error.message);
    // Fallback to first article if AI fails
    return articles[0];
  }
}

// Curate articles for all categories
async function curateAllArticles(articlesByCategory) {
  const categories = Object.keys(articlesByCategory);
  const curatedArticles = {};

  await Promise.all(
    categories.map(async category => {
      try {
        curatedArticles[category] = await curateArticle(category, articlesByCategory[category]);
      } catch (error) {
        console.error(`Failed to curate ${category}:`, error.message);
        curatedArticles[category] = null;
      }
    })
  );

  return curatedArticles;
}

module.exports = {
  curateArticle,
  curateAllArticles
};
