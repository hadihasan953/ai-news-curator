import { settings } from "../config/settings.js";

/**
 * Check if an article matches the keyword filter
 * @param {Object} article - Article object with title, content, contentSnippet
 * @returns {boolean} - True if article matches keywords or filter is disabled
 */
export function matchesKeywordFilter(article) {
    // If filter is disabled, include all articles
    if (!settings.keywordFilter.enabled) {
        return true;
    }

    const keywords = settings.keywordFilter.keywords;
    const caseSensitive = settings.keywordFilter.caseSensitive;

    // Combine all searchable text
    const searchText = [
        article.title || "",
        article.content || "",
        article.contentSnippet || "",
        article.description || ""
    ].join(" ");

    // Prepare text for comparison
    const textToSearch = caseSensitive ? searchText : searchText.toLowerCase();

    // Check if any keyword matches
    return keywords.some(keyword => {
        const keywordToMatch = caseSensitive ? keyword : keyword.toLowerCase();
        return textToSearch.includes(keywordToMatch);
    });
}

/**
 * Filter an array of articles based on keywords
 * @param {Array} articles - Array of article objects
 * @returns {Array} - Filtered articles
 */
export function filterArticlesByKeywords(articles) {
    if (!settings.keywordFilter.enabled) {
        return articles;
    }

    const filtered = articles.filter(matchesKeywordFilter);
    console.log(`🔍 Filtered ${articles.length} articles to ${filtered.length} matching keywords: ${settings.keywordFilter.keywords.join(", ")}`);

    return filtered;
}
