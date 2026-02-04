/**
 * Group articles by similar topics/stories using title similarity
 */

/**
 * Calculate similarity between two strings (0 to 1)
 */
function calculateSimilarity(str1, str2) {
    const words1 = str1.toLowerCase().split(/\W+/).filter(w => w.length > 3);
    const words2 = str2.toLowerCase().split(/\W+/).filter(w => w.length > 3);

    const commonWords = words1.filter(word => words2.includes(word));
    const similarity = (commonWords.length * 2) / (words1.length + words2.length);

    return similarity;
}

/**
 * Group articles from different perspectives about the same story
 */
export function groupArticlesByStory(leftArticles, centerArticles, rightArticles) {
    const stories = [];
    const used = { left: new Set(), center: new Set(), right: new Set() };

    // Start with left articles and find matching center/right articles
    leftArticles.forEach((leftArticle, leftIdx) => {
        if (used.left.has(leftIdx)) return;

        const story = {
            left: leftArticle,
            center: null,
            right: null,
            title: leftArticle.title
        };

        // Find best matching center article
        let bestCenterMatch = null;
        let bestCenterScore = 0;
        centerArticles.forEach((centerArticle, centerIdx) => {
            if (used.center.has(centerIdx)) return;
            const score = calculateSimilarity(leftArticle.title, centerArticle.title);
            if (score > bestCenterScore && score > 0.3) { // 30% similarity threshold
                bestCenterScore = score;
                bestCenterMatch = { article: centerArticle, idx: centerIdx };
            }
        });

        if (bestCenterMatch) {
            story.center = bestCenterMatch.article;
            used.center.add(bestCenterMatch.idx);
        }

        // Find best matching right article
        let bestRightMatch = null;
        let bestRightScore = 0;
        rightArticles.forEach((rightArticle, rightIdx) => {
            if (used.right.has(rightIdx)) return;
            const score = calculateSimilarity(leftArticle.title, rightArticle.title);
            if (score > bestRightScore && score > 0.3) {
                bestRightScore = score;
                bestRightMatch = { article: rightArticle, idx: rightIdx };
            }
        });

        if (bestRightMatch) {
            story.right = bestRightMatch.article;
            used.right.add(bestRightMatch.idx);
        }

        // Only add story if we have at least 2 perspectives
        if (story.center || story.right) {
            stories.push(story);
            used.left.add(leftIdx);
        }
    });

    // Add remaining center articles and try to match with right
    centerArticles.forEach((centerArticle, centerIdx) => {
        if (used.center.has(centerIdx)) return;

        const story = {
            left: null,
            center: centerArticle,
            right: null,
            title: centerArticle.title
        };

        // Find matching right article
        let bestRightMatch = null;
        let bestRightScore = 0;
        rightArticles.forEach((rightArticle, rightIdx) => {
            if (used.right.has(rightIdx)) return;
            const score = calculateSimilarity(centerArticle.title, rightArticle.title);
            if (score > bestRightScore && score > 0.3) {
                bestRightScore = score;
                bestRightMatch = { article: rightArticle, idx: rightIdx };
            }
        });

        if (bestRightMatch) {
            story.right = bestRightMatch.article;
            used.right.add(bestRightMatch.idx);
            stories.push(story);
            used.center.add(centerIdx);
        }
    });

    console.log(`📊 Grouped ${stories.length} stories from multiple perspectives`);
    return stories;
}

/**
 * Extract keywords from article titles to find common topics
 */
export function extractTopicKeywords(title) {
    const stopWords = ['the', 'and', 'for', 'with', 'says', 'after', 'over', 'from', 'about', 'new'];
    const words = title.toLowerCase()
        .split(/\W+/)
        .filter(w => w.length > 4 && !stopWords.includes(w));
    return words;
}
