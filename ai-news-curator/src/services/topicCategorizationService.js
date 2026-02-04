/**
 * Categorize articles by topics/keywords
 */

// Define topic categories with their keywords
const topicCategories = {
    "🏛️ Politics & Trump": ["trump", "maga", "desantis", "nikki haley", "ron desantis", "vivek", "election", "congress", "senate", "politician", "vote", "harris", "biden"],
    "💰 Economy & Markets": ["economy", "market", "stock", "bitcoin", "crypto", "gold", "dollar", "inflation", "fed", "bank", "trading", "price", "oil", "business", "company", "financial", "revenue", "profit", "investment", "nasdaq", "dow", "s&p", "wall street", "billion", "million"],
    "🌍 World News": ["ukraine", "russia", "israel", "gaza", "iran", "syria", "afghanistan", "pakistan", "saudi", "china", "korea", "europe", "war", "military", "conflict"],
    "🤖 AI & Technology": ["ai", "artificial intelligence", "chatgpt", "openai", "machine learning", "robot", "technology", "tech", "google", "microsoft", "apple", "meta", "software", "app", "smartphone", "computer", "internet", "cyber", "data", "digital", "silicon valley", "tesla", "spacex", "elon", "musk"],
    "⚖️ Crime & Justice": ["court", "trial", "arrest", "police", "crime", "murder", "lawsuit", "investigation", "charges", "guilty", "prison", "jail", "sentenced", "killed", "death", "shooting", "attack"],
    "🏥 Health & Science": ["health", "medical", "vaccine", "covid", "disease", "study", "research", "cancer", "drug", "hospital", "doctor", "patient", "treatment", "fda", "cdc", "died", "virus"],
    "🌦️ Climate & Environment": ["climate", "weather", "hurricane", "flood", "earthquake", "environment", "carbon", "green", "energy", "solar", "wildfire", "storm", "temperature"],
    "⚽ Sports": ["sports", "football", "soccer", "basketball", "baseball", "championship", "game", "team", "player", "nfl", "nba", "olympics", "fifa", "super bowl", "coach", "goal", "win", "loss"],
    "🎬 Entertainment": ["movie", "film", "music", "actor", "celebrity", "hollywood", "netflix", "streaming", "concert", "album", "grammy", "oscar", "emmy", "taylor swift", "beyonce", "star", "show"]
};

/**
 * Categorize an article based on its title and content
 */
export function categorizeArticle(article) {
    const text = `${article.title} ${article.summary || article.contentSnippet || ""}`.toLowerCase();

    const categoryScores = {};

    for (const [category, keywords] of Object.entries(topicCategories)) {
        let score = 0;
        keywords.forEach(keyword => {
            if (text.includes(keyword)) {
                score += 1;
            }
        });
        categoryScores[category] = score;
    }

    // Find category with highest score
    let bestCategory = "📰 Other News";
    let bestScore = 0;

    for (const [category, score] of Object.entries(categoryScores)) {
        if (score > bestScore) {
            bestScore = score;
            bestCategory = category;
        }
    }

    return bestCategory;
}

/**
 * Group articles by category
 */
export function groupArticlesByCategory(articles) {
    const categorized = {};

    articles.forEach(article => {
        const category = categorizeArticle(article);

        if (!categorized[category]) {
            categorized[category] = [];
        }

        categorized[category].push(article);
    });

    console.log(`📊 Categorized articles into ${Object.keys(categorized).length} topics`);
    return categorized;
}

/**
 * Group stories by category (for perspective view)
 */
export function groupStoriesByCategory(stories) {
    const categorized = {};

    stories.forEach(story => {
        // Use the first available article to determine category
        const sampleArticle = story.left || story.center || story.right;
        const category = categorizeArticle(sampleArticle);

        if (!categorized[category]) {
            categorized[category] = [];
        }

        categorized[category].push(story);
    });

    console.log(`📊 Grouped ${stories.length} stories into ${Object.keys(categorized).length} categories`);
    return categorized;
}

/**
 * Get all available categories
 */
export function getAllCategories() {
    return Object.keys(topicCategories);
}
