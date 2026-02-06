export const settings = {
    notificationsEnabled: true,
    perspectiveMode: false,
    enableSummarization: false,
    maxCategoriesPerEmail: 50,
    maxArticlesPerCategory: 5,
    maxArticleAgeHours: 24,
    onlyHighPrioritySources: false,
    enabledCategories: {
        "🤖 AI & Technology": true,
        "🏛️ Politics & Trump": true,
        "💰 Economy & Markets": true,
        "🌍 World News": true,
        "⚖️ Crime & Justice": true,
        "🏥 Health & Science": true,
        "🌦️ Climate & Environment": true,
        "⚽ Sports": true,
        "🎬 Entertainment": false,
        "📰 Other News": true
    },
    keywordFilter: {
        enabled: true, // Set true to enable category-based filtering
        categories: {
            "🤖 AI & Technology": ["AI", "artificial intelligence", "machine learning", "ChatGPT", "OpenAI"],
            "🏛️ Politics & Trump": ["Trump", "Biden", "election", "senate", "government"],
            "💰 Economy & Markets": ["stock", "market", "inflation", "crypto", "economy"],
            "🌍 World News": ["world", "international", "UN", "diplomacy", "global"],
            "⚖️ Crime & Justice": ["crime", "arrest", "trial", "law", "police", "court"],
            "🏥 Health & Science": ["vaccine", "COVID", "study", "research", "hospital", "doctor"],
            "🌦️ Climate & Environment": ["climate", "environment", "flood", "storm", "temperature"],
            "⚽ Sports": ["football", "soccer", "goal", "match", "transfer", "player", "league", "club"],
            "📰 Other News": []
        },
        caseSensitive: false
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
        cnnArabic: true,
        bbcSportFootball: true,
        guardianFootball: true,
        skyFootball: true
    }
};