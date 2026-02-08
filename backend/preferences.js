// User preferences for article curation
// Customize these to match your interests and the AI will prioritize articles accordingly

const USER_PREFERENCES = {
  'ai-tech': {
    description: 'AI, technology startups, venture capital, and innovation',
    specific_interests: [
      'NEW US-based startups and companies in FinTech (financial technology, digital payments, crypto/blockchain companies, neobanks, payment processors)',
      'NEW US-based mental health tech startups (therapy apps, mental wellness platforms, psychiatric care technology)',
      'NEW US-based gaming industry startups and companies (game studios, gaming platforms, esports)',
      'NEW US-based B2B SaaS companies (enterprise software, productivity tools, business platforms, developer tools)',
      'Funding announcements for startups in these specific sectors',
      'Product launches from startups in FinTech, mental health, gaming, or B2B SaaS',
      'Acquisitions or major news about these types of companies'
    ],
    priority_note: 'MUST be about specific startup companies making news, not generic tech trends or international policy. US-based startups strongly preferred unless the article directly involves the sectors above.',
    avoid: [
      'Generic tech news without specific startup/company focus',
      'International tech policy unless directly about US startups',
      'Hardware reviews or product reviews',
      'Social media company drama',
      'Cryptocurrency price speculation or trading news',
      'Big tech companies (Google, Apple, Microsoft) unless acquiring a startup',
      'Government regulations or policy changes (unless affecting US startups directly)'
    ]
  },

  'health-medicine': {
    description: 'health, medicine, medical research, and wellness',
    specific_interests: [
      'Longevity research and anti-aging studies',
      'Cancer prevention and risk reduction strategies',
      'Diet, exercise, and lifestyle factors that extend lifespan',
      'Mental health treatment breakthroughs (therapy, medications, interventions)',
      'Clinical trials showing promising results',
      'Evidence-based interventions for healthspan extension'
    ],
    avoid: [
      'Celebrity health news',
      'Unproven supplements or fad diets',
      'Pediatric medicine (unless related to mental health)',
      'Veterinary medicine'
    ]
  },

  'stock-trading': {
    description: 'stock trading, market analysis, investing, and finance',
    specific_interests: [
      'Market trends and analysis',
      'Individual stock insights',
      'Investment strategies',
      'Economic indicators',
      'Sector analysis (especially tech, healthcare)',
      'IPO and market opportunities'
    ],
    avoid: [
      'Day trading tips',
      'Get-rich-quick schemes',
      'Crypto pump and dumps'
    ]
  },

  'dogs': {
    description: 'dogs, pet care, training, and dog health',
    specific_interests: [
      'Dog health and wellness',
      'Training techniques',
      'Breed-specific information',
      'Veterinary breakthroughs',
      'Dog behavior science',
      'Pet care innovations'
    ],
    avoid: [
      'Cat content',
      'Product advertisements disguised as articles',
      'Extreme or controversial training methods'
    ]
  }
};

// Generate a detailed curation prompt for a category
function getCurationPrompt(category, articles) {
  const prefs = USER_PREFERENCES[category];

  if (!prefs) {
    throw new Error(`No preferences found for category: ${category}`);
  }

  const interestsList = prefs.specific_interests
    .map(interest => `  • ${interest}`)
    .join('\n');

  const avoidList = prefs.avoid
    .map(item => `  • ${item}`)
    .join('\n');

  const priorityNote = prefs.priority_note
    ? `\n⚠️ IMPORTANT: ${prefs.priority_note}\n`
    : '';

  return `You are an expert news curator specializing in ${prefs.description}.

Task: Select THE ONE best must-read article that matches the user's specific interests.
${priorityNote}
USER'S SPECIFIC INTERESTS (prioritize these):
${interestsList}

TOPICS TO AVOID:
${avoidList}

Selection Criteria (in priority order):
1. Strong match with user's specific interests above
2. High-quality writing and analysis
3. Timely and relevant
4. Authoritative and trustworthy source
5. Actionable insights or important breakthrough information
6. Engaging and well-researched content

Articles:
${articles}

Return ONLY the article number of the best match for the user's interests. Just the number, nothing else.`;
}

module.exports = {
  USER_PREFERENCES,
  getCurationPrompt
};
