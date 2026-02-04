export const settings = {
    notificationsEnabled: true,
    perspectiveMode: false, // Disable left/center/right layout - just show simple news list
    enableSummarization: false, // Set to true to use AI summarization (requires API credits)
    maxCategoriesPerEmail: 50, // Show ALL categories that have stories (no limit)
    enabledCategories: {
        "🤖 AI & Technology": true,
        "🏛️ Politics & Trump": true,
        "💰 Economy & Markets": true,
        "🌍 World News": true,
        "⚖️ Crime & Justice": true,
        "🏥 Health & Science": true,
        "🌦️ Climate & Environment": true,
        "⚽ Sports": false, // Disabled - won't appear in emails
        "🎬 Entertainment": false, // Disabled - won't appear in emails
        "📰 Other News": true
    },
    keywordFilter: {
        enabled: false, // Set to true to filter by keywords
        keywords: ["AI", "artificial intelligence", "machine learning", "ChatGPT", "OpenAI"], // Add your keywords here
        caseSensitive: false // Case insensitive matching
    },
    sources: {
        bbc: true,
        bbcWorld: true,
        bbcBusiness: true,
        cnn: true,
        foxNews: true,
        techcrunch: true,
        theVerge: true,
        npr: true,
        cbsNews: true,
        guardian: true,
        nyPost: true,
        alSumaria: true,
        bbcArabic: true,
        nna: true,
        cnnArabic: true
    }
};