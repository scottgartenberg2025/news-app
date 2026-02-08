// Article sources configuration for each category

const PAYWALLED_DOMAINS = [
  'wsj.com',
  'nytimes.com',
  'economist.com',
  'ft.com',
  'bloomberg.com',
  'barrons.com',
  'ft.com',
  'hbr.org'
];

const SOURCES = {
  'ai-tech': [
    {
      type: 'rss',
      url: 'https://techcrunch.com/feed/',
      name: 'TechCrunch'
    },
    {
      type: 'rss',
      url: 'https://blog.ycombinator.com/feed/',
      name: 'Y Combinator'
    },
    {
      type: 'rss',
      url: 'https://a16z.com/feed/',
      name: 'Andreessen Horowitz'
    },
    {
      type: 'rss',
      url: 'https://www.sequoiacap.com/blog/feed/',
      name: 'Sequoia Capital'
    },
    {
      type: 'hackernews',
      url: 'https://hacker-news.firebaseio.com/v0/topstories.json',
      name: 'Hacker News'
    }
  ],
  'health-medicine': [
    {
      type: 'rss',
      url: 'https://www.medicalnewstoday.com/rss/news.xml',
      name: 'Medical News Today'
    },
    {
      type: 'rss',
      url: 'https://www.nih.gov/news-events/news-releases/rss.xml',
      name: 'NIH News'
    },
    {
      type: 'rss',
      url: 'https://www.sciencedaily.com/rss/health_medicine.xml',
      name: 'Science Daily Health'
    },
    {
      type: 'rss',
      url: 'https://feeds.aappublications.org/pediatrics/recent',
      name: 'Pediatrics Journal'
    }
  ],
  'stock-trading': [
    {
      type: 'rss',
      url: 'https://finance.yahoo.com/news/rssindex',
      name: 'Yahoo Finance'
    },
    {
      type: 'rss',
      url: 'https://www.marketwatch.com/rss/topstories',
      name: 'MarketWatch'
    },
    {
      type: 'rss',
      url: 'https://www.investopedia.com/feedbuilder/feed/getfeed?feedName=rss_headline',
      name: 'Investopedia'
    },
    {
      type: 'rss',
      url: 'https://seekingalpha.com/feed.xml',
      name: 'Seeking Alpha'
    }
  ],
  'dogs': [
    {
      type: 'rss',
      url: 'https://www.akc.org/feed/',
      name: 'American Kennel Club'
    },
    {
      type: 'rss',
      url: 'https://www.rover.com/blog/feed/',
      name: 'Rover Blog'
    },
    {
      type: 'rss',
      url: 'https://www.dogster.com/feed',
      name: 'Dogster'
    },
    {
      type: 'rss',
      url: 'https://thebark.com/feed',
      name: 'The Bark'
    }
  ]
};

const CATEGORY_DESCRIPTIONS = {
  'ai-tech': 'AI, technology startups, venture capital, and innovation',
  'health-medicine': 'health, medicine, medical research, and wellness',
  'stock-trading': 'stock trading, market analysis, investing, and finance',
  'dogs': 'dogs, pet care, training, and dog health'
};

module.exports = {
  SOURCES,
  PAYWALLED_DOMAINS,
  CATEGORY_DESCRIPTIONS
};
